import React, { useState, useEffect, useRef } from 'react';
import { CalendarDays, ChartNoAxesCombined, GraduationCap, Layers, Send, TriangleAlert, X } from 'lucide-react';
import { useAppStore, useSemesterStore } from '../../store';
import { buildCalculationReport } from '../../core/calculation-report';
import { classifyGuideQuestion, createGuideRateLimit, findGuidePolicy, formatGuidePolicy, GUIDE_COOLDOWN_MS, GUIDE_ENDPOINT, GUIDE_GREETINGS, GUIDE_QUESTION_LIMIT } from '../../core/academic-guide';
import { useAccessibleDialog } from '../../hooks/useAccessibleDialog';
import { DataPrivacyNote } from '../common/data-privacy-note';
import { MascotReference } from '../illustrations/mascot-reference';
import { requestGuideSelection } from './gemini-chat';

const MAX_RETRY_SECONDS = 60;
const LEGACY_KEY_STORAGE = 'bu_gemini_api_key';
const GUIDE_NAME = 'BU Academic Guide';

function GabayAvatar() {
  return <svg className="gabay-avatar" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <rect x="2" y="2" width="36" height="36" rx="9" fill="#f7ecda" />
    <rect x="5" y="10" width="17" height="17" rx="4" fill="#326ff0" />
    <circle cx="27" cy="23" r="9" fill="#ff8046" />
    <g fill="#142044">
      <circle cx="9.5" cy="16.5" r="1.1" /><circle cx="15.5" cy="16.5" r="1.1" />
      <circle cx="24" cy="21.5" r="1.1" /><circle cx="30" cy="21.5" r="1.1" />
    </g>
    <path d="M10 21q2.5 3 5 0m9.5 5q2.5 3 5 0" fill="none" stroke="#142044" strokeWidth="1.3" strokeLinecap="round" />
  </svg>;
}

export const BuenoAiDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const onlineRequest = useRef<AbortController | null>(null);
  const nextGreeting = useRef(1);
  const close = () => { onlineRequest.current?.abort(); setIsOpen(false); };
  const dialogRef = useAccessibleDialog(isOpen, close);
  const [query, setQuery] = useState('');
  const [hasServerKey, setHasServerKey] = useState(false);

  const [hasLegacyKey, setHasLegacyKey] = useState(() => {
    try {
      return window.localStorage.getItem(LEGACY_KEY_STORAGE) !== null;
    } catch {
      return false;
    }
  });

  const [aiChatMessages, setAiChatMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Rate Limiting States
  const [cooldownRemaining, setCooldownRemaining] = useState<number>(0);
  const [takeQuestion] = useState(createGuideRateLimit);
  const [rateLimitWarning, setRateLimitWarning] = useState<string>('');

  const chatBodyRef = useRef<HTMLDivElement | null>(null);
  const displayedMessageCount = useRef(0);

  const semesters = useSemesterStore((s) => s.semesters);
  useEffect(() => () => onlineRequest.current?.abort(), []);
  useEffect(() => {
    if (!isOpen || !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return;
    const controller = new AbortController();
    void fetch(GUIDE_ENDPOINT, { signal: controller.signal })
      .then(response => setHasServerKey(response.status === 204))
      .catch(() => { if (!controller.signal.aborted) setHasServerKey(false); });
    return () => controller.abort();
  }, [isOpen]);

  // Auto-scroll chat
  useEffect(() => {
    const body = chatBodyRef.current;
    if (!isOpen || !body || !aiChatMessages.length) return;
    if (aiChatMessages.length > displayedMessageCount.current) {
      body.querySelector('.gabay-message-row:last-child[data-sender="ai"]')?.setAttribute('data-arrived', '');
      displayedMessageCount.current = aiChatMessages.length;
    }
    body.scrollTop = body.scrollHeight;
  }, [aiChatMessages.length, isAiLoading, isOpen]);

  // Cooldown countdown timer
  useEffect(() => {
    if (cooldownRemaining <= 0) return;
    const timer = setInterval(() => {
      setCooldownRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownRemaining]);

  const clearStoredKey = () => {
    try {
      window.localStorage.removeItem(LEGACY_KEY_STORAGE);
      setHasLegacyKey(false);
      setRateLimitWarning('');
    } catch {
      setRateLimitWarning('The browser could not remove the saved key. Clear this site’s storage on shared devices.');
    }
  };

  const handleAnalyzeGrades = () => {
    if (semesters.length === 0) {
      setAiChatMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'No semesters detected yet! Add your courses in the Calculator tab or scan your COR/grades to receive a personalized academic diagnostic.',
        },
      ]);
      return;
    }

    const report = buildCalculationReport(semesters, useAppStore.getState().degreeRequirements);
    const { stats } = report;
    const average = report.errors.length || !stats.gradedUnits ? 'Pending review' : stats.cumulativeGWA.toFixed(4);
    const diagnostics = [
      '**Academic record review**',
      'Cumulative GWA: ' + average,
      'Standing: ' + report.standing.label,
      !report.errors.length ? `Latin honors review: ${report.latin.label}. ${report.latin.note}` : '',
      ...report.errors.slice(0, 2),
      ...report.latinIssues,
      stats.hasInc ? 'Complete an INC within one school year. See Section III, The Grade of Incomplete, printed p. 20 / PDF p. 30.' : '',
      'Confirm prescribed loads and official eligibility with your college.',
    ].filter(Boolean).join('\n\n');

    setAiChatMessages((prev) => [
      ...prev,
      { sender: 'user', text: 'Analyze my current grades and Latin Honor eligibility.' },
      { sender: 'ai', text: diagnostics },
    ]);
  };

  const executeSendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || trimmed.length > GUIDE_QUESTION_LIMIT || onlineRequest.current) return;
    const wait = cooldownRemaining || takeQuestion(Date.now());
    if (wait) {
      setRateLimitWarning(`Please wait ${wait}s before sending another question.`);
      setCooldownRemaining(wait);
      return;
    }

    setRateLimitWarning('');
    setCooldownRemaining(GUIDE_COOLDOWN_MS / 1_000);
    setQuery('');

    // Append user message
    setAiChatMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);

    const scope = classifyGuideQuestion(trimmed);
    const append = (text: string) => setAiChatMessages(previous => [...previous, { sender: 'ai', text }]);
    if (scope.kind === 'greeting') {
      append(GUIDE_GREETINGS[nextGreeting.current]);
      nextGreeting.current = (nextGreeting.current + 1) % GUIDE_GREETINGS.length;
      return;
    }
    if (scope.kind === 'local') { append(scope.answer); return; }
    const localReply = formatGuidePolicy(scope.policies[0]);
    if (!hasServerKey || scope.policies.length === 1) {
      append(localReply);
      return;
    }

    const controller = new AbortController();
    onlineRequest.current = controller;
    setIsAiLoading(true);
    try {
      const response = await requestGuideSelection(scope.question, controller.signal);
      if (controller.signal.aborted) return;
      if (response.status === 429) {
        const retry = Number(response.headers.get('Retry-After'));
        setCooldownRemaining(retry > 0 ? Math.min(MAX_RETRY_SECONDS, Math.ceil(retry)) : MAX_RETRY_SECONDS);
        setRateLimitWarning('The online guide is temporarily rate limited. Here is a local Handbook excerpt.');
        append(localReply);
        return;
      }
      if (!response.ok) throw new Error('Guide policy selection unavailable.');
      const { policyId } = await response.json() as { policyId?: unknown };
      if (controller.signal.aborted) return;
      const policy = findGuidePolicy(scope.policies, policyId);
      append(policyId === null ? 'I don’t have enough information to answer that. Try asking about one grade or academic policy at a time.' : policy ? formatGuidePolicy(policy) : localReply);
    } catch {
      if (!controller.signal.aborted) append('Online advisor unavailable. Local handbook answer follows.\n\n' + localReply);
    } finally {
      if (onlineRequest.current === controller) {
        onlineRequest.current = null;
        setIsAiLoading(false);
      }
    }
  };

  return (
    <>
      <button type="button" className="bueno-ai-floating-btn" aria-haspopup="dialog" aria-label={`Ask ${GUIDE_NAME}`}
        onClick={() => setIsOpen(true)}>
        <span className="gabay-launcher-mark" aria-hidden="true"><GabayAvatar /></span>
        <span className="gabay-launcher-label" aria-hidden="true">Ask {GUIDE_NAME}</span>
      </button>

      {/* Modal Overlay & Drawer */}
      {isOpen && (
        <div
          className="modal-overlay gabay-overlay"
          role="dialog" aria-modal="true" aria-labelledby="bueno-helper-title" ref={dialogRef}
          onClick={event => { if (event.target === event.currentTarget) close(); }}
        >
          <div className="modal-content bueno-ai-modal">
            <header className="gabay-header">
              <div className="gabay-identity">
                <GabayAvatar />
                <div>
                  <div className="gabay-title">
                    <h2 id="bueno-helper-title">{GUIDE_NAME}</h2>
                  </div>
                  <p>Independent student helper</p>
                </div>
              </div>

              {/* Close Button Only (API Key settings removed per user directive) */}
              <button
                type="button"
                className="modal-close-btn"
                onClick={close}
                aria-label={`Close ${GUIDE_NAME}`}
              >
                <X size={20} aria-hidden="true" />
              </button>

            </header>

            <div className="gabay-body" ref={chatBodyRef}>
              {aiChatMessages.length === 0 && (
                <div className="gabay-welcome">
                  <div>
                    <h3>{GUIDE_GREETINGS[0]}</h3>
                    <p>Ask about grades, honors, or planning your next term.</p>
                  </div>
                  <MascotReference scene="gabay-bu" className="gabay-study-scene" />
                </div>
              )}
              <div className="gabay-shortcuts" role="group" aria-label="Suggested questions">
                <button
                  type="button"
                  className="btn"
                  onClick={handleAnalyzeGrades}
                >
                  <ChartNoAxesCombined size={18} aria-hidden="true" />
                  Review my grades
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => executeSendPrompt('What are the cutoffs and criteria for Latin graduation honors in BU?')}
                >
                  <GraduationCap size={18} aria-hidden="true" />
                  Latin honors
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => executeSendPrompt('What are the rules on underloading and does it disqualify from Latin honors?')}
                >
                  <Layers size={18} aria-hidden="true" />
                  Underloaded terms
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => executeSendPrompt('What is the deadline and rule for removing an INC grade in BU?')}
                >
                  <CalendarDays size={18} aria-hidden="true" />
                  INC deadline
                </button>
              </div>

              {hasLegacyKey && <div className="v2-dialog-note gabay-online-note">
                <button type="button" className="btn btn-secondary" onClick={clearStoredKey}>Clear saved key</button>
              </div>}

              {/* Rate Limit Warning Banner */}
              {rateLimitWarning && (
                <div className="gabay-warning" role="status">
                  <TriangleAlert size={16} aria-hidden="true" />
                  <span>{rateLimitWarning}</span>
                </div>
              )}

              {/* Chat Messages Container */}
              <div className="gabay-messages" role="log" aria-label="Chat messages">
                {/* Chat Message Bubbles */}
                {aiChatMessages.map((msg, idx) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={idx}
                      className="gabay-message-row"
                      data-sender={msg.sender}
                    >
                      {!isUser && <GabayAvatar />}
                      <div className="gabay-message">
                        <span className="gabay-message-author">{isUser ? 'You' : GUIDE_NAME}</span>
                        {msg.text.split(/(\*\*.*?\*\*)/g).map((part, i) =>
                          part.startsWith('**') && part.endsWith('**')
                            ? <strong key={i}>{part.slice(2, -2)}</strong>
                            : part
                        )}
                      </div>
                    </div>
                  );
                })}

              </div>
              {isAiLoading && (
                <div className="gabay-loading" role="status">
                  <span className="gabay-loading-dots" aria-hidden="true"><span /><span /><span /></span>
                  <span>Looking up a Handbook entry…</span>
                </div>
              )}
            </div>

            <footer className="gabay-footer">
              <DataPrivacyNote id="gabay-data-privacy">
                Review my grades runs in this browser. {hasServerKey
                  ? 'Google may receive Handbook topic keywords and relevant excerpts. Leave out grades and student IDs.'
                  : 'Questions stay in this browser.'}
              </DataPrivacyNote>
              <form className="gabay-composer" onSubmit={event => { event.preventDefault(); void executeSendPrompt(query); }}>
                <input
                  type="text"
                  aria-label={`Question for ${GUIDE_NAME}`}
                  aria-describedby="gabay-data-privacy"
                  className="form-control"
                  placeholder="Ask about the calculator or Handbook…"
                  value={query}
                  maxLength={GUIDE_QUESTION_LIMIT}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button
                  type="submit"
                  className="btn btn-primary gabay-send"
                  disabled={isAiLoading || cooldownRemaining > 0 || !query.trim()}
                  aria-label="Send question"
                  title={cooldownRemaining > 0 ? `Cooldown active (${cooldownRemaining}s)` : 'Send Question'}
                >
                  {cooldownRemaining > 0 ? (
                    <span aria-hidden="true">{cooldownRemaining}s</span>
                  ) : (
                    <Send size={19} aria-hidden="true" />
                  )}
                </button>
              </form>
              <p>Unofficial, independent student helper. No affiliation with or endorsement by Bicol University.</p>
            </footer>
          </div>
        </div>
      )}
    </>
  );
};
