# BU GWA Mascot Design Reference & Visual Specification (V2)

Authoritative visual reference and brand rules for the **BU GWA Companion Duo** across all application views and themes.
Baseline reference: The [Welcome Page Scene](../../../src/components/illustrations/welcome-grade-scene.tsx) pairs a flat blue square and coral circle with the original tilted grade sheet. Both themes use thin, solid black monoline arms and legs, small circular hands, and simple faces.

## Handbook About cards

- **About the project** uses [Blue and Coral assembling a calculator](../../../src/assets/mascot-references/handbook-about-calculator-workbench.png). Their black monoline limbs and round hands sit inside a cream oval for contrast in both themes. The oval crops any glow at the asset edge.
- **University and handbook resources** uses the original [StudentDuo chart illustration](../../../src/components/illustrations/student-duo.tsx) moved from **About the project**. The SVG has a transparent background and white chart paper in both themes.

Built-in ImageGen prompt for the About illustration. Image 1 was the supplied chart duo.

> New website illustration, flat vector-like sticker artwork with hard clean edges, landscape 3:2. Image 1 is the style and character reference. Draw the same smiling blue rounded square and coral-orange circle, each with two little vertical oval eyes, tiny curved smile, thin black wire arms and legs, little black dot hands and thin black feet. They are building a small calculator together. Blue holds a plain white calculator body steady on a small ochre worktable while Coral presses a single coral key, both full faces and feet visible. As in the reference use matte single-color fills, almost no outline on the bodies, no shadows. Behind the duo is one SOLID FLAT pale yellow rounded oval cutout for readability in dark mode. Put the scene against genuine transparent pixels with an absolutely crisp cutout edge at the yellow oval. The transparent area is totally empty with no fading. Zero glow, zero bloom, zero lighting effects, no drop shadow, no coloring outside sharp shapes, no gradients, no reflections, no soft shading. It should look like the reference's clean flat line drawing. No words, numbers, branding, or other characters. Full scene with little padding.

## Approved scoped artwork update — 2026-11-23

For **dark Calculator and both footer themes**, the visual style anchor is the approved light Calculator PNG, `src/assets/mascot-references/calculator-review-light.png`. Match its rounded proportions, soft shading, clean outlines and friendly faces. The user approved all three replacement PNGs after reviewing enlarged and actual-size mockups.
- Dark Calculator: night study desk, ledger, calculator and one lamp, with circular ivory hands and short feet.
- Light footer: waving companions seated on two books, with dark limbs and small feet.
- Dark footer: seated companions sharing a small reading lamp, with ivory limbs and small feet.
- Source previews and prompts: `docs/redesign/assets/mascot-review-2026-11-23/`.
- Production files: `calculator-study-night-approved.png`, `footer-books-light-approved.png`, `footer-books-dark-approved.png` under `src/assets/mascot-references/`.

This scoped update takes precedence over the older flat-art direction for those three scenes. The Welcome artwork and other existing illustrations retain their existing references.

The dark Calculator desk uses `calculator-study-night-monoline.png`. It retains the study desk, lamp, ledger and calculator, with flat mascot bodies, thin black limbs and small round hands. The shared footer uses `footer-books-light-monoline.png` for the waving duo and `footer-books-dark-monoline.png` for the lamp scene. Both use flat blue and coral bodies, thin black limbs and small circular hands. Earlier variants remain in the asset directory.

### Approved semester result artwork — 2026-11-23
The user approved all five result previews. Dean's and President's List each use separate soft-shaded light/dark scenes matching the approved Calculator/footer style. Dark semester support preserves the reading composition with a wooden bench and short connected ivory feet. Production copies are `results-dean-{light,dark}-approved.png`, `results-president-{light,dark}-approved.png`, and `results-support-dark-approved.png` under `src/assets/mascot-references/`. Review sources: `docs/redesign/assets/result-review-2026-11-23/`.

### Latin Honors result artwork — both themes

Use the [flat Support illustration](../../../src/assets/mascot-references/results-support-light.svg) as the reference for the Latin Honors set. It also supplies the shared support scene. The rounded royal-blue square and coral circle stay together, with flat fills, two narrow vertical eyes per face, and one curved smile. Keep faces clear of fabrics and props.

| Feature | Production palette and proportions |
|---|---|
| Bodies | Blue `#3179FC`, coral `#FC7A51`. In a 480 × 300 viewBox, the blue body is about 108 × 108 with 24-unit corners, and coral is about 110 units in diameter. |
| Faces | Near black `#121419`. Eyes are approximately 7 × 13, and smile strokes are 4 units wide with round ends. |
| Arms, hands, legs, feet | Warm charcoal `#2F2E2C`, sampled from the Support art. Use 4.5-unit curved limb strokes, round 11-unit hands, and short oval feet attached to the legs. Keep the same charcoal in both themes. |
| Contrast | Place the duo against a honey gold arch, with a pale sand ground shape behind the feet. Keep the rest of the SVG transparent so the same asset works on white and graphite. Dark limbs must read against the art’s own light shapes. |

Use one transparent illustration per rank in both themes. Summa and Cum Laude use 960 × 600 SVGs. Magna uses the approved sash-and-medal PNG. The regalia are illustrative, and the result labels retain the calculator’s unofficial framing.

Rank artwork depicts the current GWA range when the record has no flagged grade or load issues, including records with unset or partial curriculum targets. Use the Support illustration for stale results, results outside the range, or records with flagged issues.

- **Summa Cum Laude** — [SVG](../../../src/assets/mascot-references/results-latin-summa.svg). Two caps, short charcoal togas and a shared raised gold laurel.
- **Magna Cum Laude** — [PNG](../../../src/assets/mascot-references/results-latin-magna-sash-medal.png). Both mascots wear one diagonal cyan sash with red and cream trim. Blue presents a cream certificate with a blue seal. Coral holds a gold medal on a short red ribbon.
- **Cum Laude** — [SVG](../../../src/assets/mascot-references/results-latin-cum-laude.svg). Blue tips a cap, while Coral holds a rolled diploma tied with a coral ribbon.

Review the current set on both dialog surfaces in the [interactive preview](../assets/latin-honors-review/review.html). It runs through Vite with synthetic records and opens the real result dialog. The [original SVG comparison](../assets/latin-honors-review/artwork-comparison.png) records the first versions.

---

## 1. Mascot Identity & Character Anatomy

The mascots are an inseparable collegiate companion duo representing academic camaraderie, clarity, and peace of mind for Bicol University students.

```
+------------------------------------+      +------------------------------------+
|          BLUE COMPANION            |      |          CORAL COMPANION           |
|         "Blue Square / Box"        |      |        "Coral Circle / Orb"        |
|                                    |      |                                    |
|  - Shape: Rounded Square (rx: 18)  |      |  - Shape: Perfect Circle           |
|  - Personality: Thoughtful, focus, |      |  - Personality: Optimistic, spark, |
|    structured, analytical          |      |    encouraging, vibrant            |
|  - Fill: #3975F6 / #326FF0         |      |  - Fill: #FF8046 / #FF8E70         |
|  - Size: ~90-100px body            |      |  - Size: ~80-90px diameter         |
|  - Eyes: 2 vertical ovals #142044  |      |  - Eyes: 2 vertical ovals #142044  |
|  - Smile: Simple upward arc        |      |  - Smile: Simple upward arc        |
+------------------------------------+      +------------------------------------+
```

### Strict Geometric & Anatomical Rules
1. **Always a Duo**: The Blue Square and Coral Circle must **always appear together** as partners. Never leave one out (fixing the Simulator bug where only one appeared per mode).
2. **Minimalist Facial Language**:
   - Eyes: Two solid, vertical ovals (`#142044`, ~3px × 5px), spaced cleanly on the upper-middle face.
   - Mouth: A single, clean curved arc stroke (`#142044`, stroke-width: 3.5px, `strokeLinecap="round"`). No teeth, tongues, open mouths, or exaggerated anime expressions.
   - Tilt: Companions can slightly tilt (-12° to +12°) to communicate curiosity, listening, or enthusiasm.
3. **Monoline Limbs & Circular Hands**:
   - Limbs: Smooth, monoline curved strokes in dark charcoal (`#142044` / `currentColor`), stroke-width 3-4px.
   - **Hands**: Must be **solid circular dots** (`circle r="4"` to `5px`).
   - **Zero Fingers**: STRICTLY NO fingers, no segmented hands, no mitten shapes, no claws, no disconnected floating blobs.
   - Feet: Simple clean forward foot strokes or oval base endpoints firmly planted on the ground plane or seat.
4. **Scale & Balance**:
   - The Coral Circle's diameter should visually balance the Blue Square's bounding box so neither dominates the scene.
   - Keep props and papers positioned below their eye lines so their faces and friendly smiles are always 100% visible and unoccluded.

---

## 2. Lighting & Theme Dual-Environment Rules

| Feature | Day / Light Mode | Night / Dark Mode |
|---|---|---|
| **Canvas Background** | `#F7F5EF` (Warm Ivory / Sand) | `#202124` (Neutral Graphite Charcoal) |
| **Surface Cards** | `#FFFFFF` | `#2B2C2E` |
| **Theme Atmosphere** | Sunlight, daylight study room, warm academic optimism | Cozy late-night focus, warm desk lamp glow, crescent moon, minimal geometric stars (`✦`, `*`) |
| **Blue Companion** | `#3975F6` | `#326FF0` |
| **Coral Companion** | `#FF8046` | `#FF8E70` |
| **Paper & Cards** | Pure crisp white (`#FFFFFF`) with dark `#202124` ink lines | Crisp white or pale cream card with dark ink (avoid dark papers that lack contrast) |
| **Accent Glow** | Warm honey yellow (`#FFD45C`) | Soft amber/periwinkle night glow |

---

## 3. Page-by-Page Audit & Specialized Design Concepts

### Page 1: Calculator Page (`CalculatorView.tsx`)
- **Current Issues**: Seated desk scene lines sometimes overlap characters; paper can look crowded on smaller screens; desk struts feel stiff.
- **Role & Emotion**: Active computation, semester ledger review, accurate grade entry.
- **Light Mode Concept (Day)**:
  - *Pose*: Standing at a sleek modern drafting counter. Blue Companion holds a tactile wooden grading ruler/stylus, while Coral Companion cheerfully uses an orange stamp/check indicator on a pristine semester course ledger card.
  - *Atmosphere*: Morning sunbeam, tidy desktop potted succulent, crisp clean lines.
- **Dark Mode Concept (Night)**:
  - *Pose*: Seated side-by-side at a warm lamplit workspace. An arched reading lamp sheds a golden downward pool of light. Coral points a warm penlight while Blue carefully organizes grade index cards.
  - *Atmosphere*: Deep graphite room, crescent moon outside window, starry focus.

---

### Page 2: Simulator Page (`SimulatorView.tsx`)
- **Light mode**: Blue holds a calculator and Coral displays a semester checklist under a pale blue arch and yellow sun. [Daytime PNG](../../../src/assets/mascot-references/simulator-grade-planning-light-monoline.png)
- **Dark mode**: Blue taps a calculator while Coral marks an open semester planner at a low table. The warm cream arch keeps their limbs visible against graphite. [Study-table PNG](../../../src/assets/mascot-references/simulator-grade-planning-dark-monoline.png)
- **Shared style**: Use flat rounded bodies, simple smiles, thin black arms and legs, and small black dot hands. Both PNGs have a transparent 960 × 600 canvas. Keep the calculator and planner readable at the existing 96 px mobile width.

---

### Page 3: Scholarship Page (`ScholarshipView.tsx`)
- **Current Issues**: Magnifier and folder lines collide; dark mode folder appears as a plain brown box; lacks dynamic interaction between companions.
- **Role & Emotion**: Rigorous requirement validation, eligibility checking, peace of mind, zero-deficiency verification.
- **Light Mode Concept (Day)**:
  - *Pose*: "The Meticulous Checklist" — Blue Companion holds a large clean round magnifying lens over an official scholarship requirement sheet; Coral Companion triumphantly holds up a golden verification check ribbon / key.
  - *Atmosphere*: Well-lit office desk, neat document tray, organized academic folder.
- **Dark Mode Concept (Night)**:
  - *Pose*: "Night Owl Retention Audit" — Companions leaning over an illuminated archive ledger. Coral holds a focused warm penlight onto the criteria table, while Blue gives an encouraging thumbs-up/wave next to a green-accented "No Deficiencies" shield.
  - *Atmosphere*: Organized filing crates, gentle ambient glow, reassurance.

---

### Page 4: Handbook & Reference Hub (`HandbookView.tsx`)
The dark headers use thin black limbs and small round black hands. Academic Policies uses the new white calendar and checklist scene. The Guide retains the calculator workflow, Overview the locked record drawer, and About the app-building card. The About project chart is a white paper card with dark ink, flanked by the flat blue and coral duo with thin black limbs in both themes.

Original scene concepts:

#### 4A. Academic Policies & Midyear (`policies`)
- **Light Mode**: Duo standing in front of an open, beautifully illustrated Bicol University Student Handbook folio with neat category tab bookmarks.
- **Dark Mode**: Companions seated together on an oversized leatherbound book bench under a hanging pendant reading lamp, highlighting a policy article.

#### 4B. User Guide / "How to Use" (`guide`)
- **Light Mode**: Coral holding an unfolded expedition parchment map with a clear 1-2-3 dotted pathway; Blue holding a clean directional compass pointer.
- **Dark Mode**: Blue Companion holding a glowing traveler's lantern illuminating the pathway; Coral planting a colorful milestone flag at Step 1.

#### 4C. Overview & Academic Scope (`overview`)
- **Light Mode**: Blue Companion holding a friendly open-source padlock / transparent privacy umbrella protecting student records; Coral giving an open-palm welcoming gesture.
- **Dark Mode**: Both companions nestled under a protective heraldic shield icon with soft ambient moonbeams, emphasizing 100% offline-first local browser privacy.

#### 4D. About & Developer (`about`)
- **Light Mode**: Blue Companion wearing modern wireframe developer glasses coding on a sleek pastel laptop; Coral Companion holding a steaming mug of cocoa/coffee, smiling proudly.
- **Dark Mode**: Late-night code crafting session. Glowing laptop keyboard illuminating both faces, tiny floating `{ }` code brackets and sparkles overhead.

---

### Page 5: Calculation Results & Honor Celebrations (`ResultMascot.tsx` / `ComputeModal.tsx`)
- **Role & Emotion**: Culmination of student effort. Needs two primary emotional tiers:
  1. **Honor / High Achievement (President's List, Dean's List)**:
     - *Pose*: Energetic high-five jump, holding a shared golden academic star or victory laurel wreath together, tiny confetti bursts.
  2. **Encouragement / Regular Standing (Reassurance & Support)**:
     - *Pose*: Empathetic arm-around-shoulder companion pose, presenting a fresh clean notebook for next term, warm smiles with a hopeful upward sun/star.
  3. **Latin Honors**: Use the rank-specific graduation illustrations or shared Support SVG from the Latin Honors result artwork section above.

---

### Page 6: Bueño AI Assistant Drawer (`BuenoAiDrawer.tsx`)
- **Current Issues**: `GabayStudyScene` is very dense with complex stacked books and mug paths that can overwhelm small mobile drawer widths.
- **Role & Emotion**: Friendly 24/7 Bicol University handbook guide and academic advisor.
- **Concept**:
  - Companions sitting together at a cozy compact consultation desk. Blue holds a quill/smart stylus; Coral holds a friendly speech bubble (`💬`) containing a small academic cap, ready to answer questions.

---

## 4. AI Image Generation Prompt (UI/UX Pro Max Standard)

Use the following master prompt template when generating reference imagery with AI models (Midjourney, Imagen 3, DALL-E 3, etc.):

```text
Professional vector character illustration, modern Scandinavian minimalist meets Japanese character design style (Dick Bruna, Notion, Headspace, Figma design aesthetic).

CHARACTERS:
A pair of friendly collegiate study mascots always appearing together:
1. Companion 1: A royal blue (#3975F6) soft-cornered rounded square (squircle) with two tiny vertical black oval eyes and a simple friendly curved stroke smile.
2. Companion 2: A vibrant coral-orange (#FF8046) perfect circle with identical facial features: two tiny vertical black oval eyes and a clean curved stroke smile.
ANATOMY & HANDS:
Clean black monoline stroke limbs (3px stroke width). CRITICAL: Hands are solid round circular dots with ABSOLUTELY ZERO FINGERS, NO CLAWS, NO MITTENS. Clean, smooth vector silhouettes.

SCENE SPECIFICS: [INSERT PAGE-SPECIFIC LIGHT OR DARK MODE SCENE DESCRIPTION HERE]

STYLE & RENDERING:
Flat 2D vector art with subtle warm depth, clean SVG geometry, balanced negative space, high contrast, uncluttered composition. Color palette strictly limited to royal blue #3975F6, coral-orange #FF8046, warm paper ivory #F7F5EF, graphite charcoal #202124, and subtle honey-gold #FFD45C accents. No gradients behind text, no photorealism, no 3D clay render, no AI-slop textures. Pure clean commercial UI illustration.
```
