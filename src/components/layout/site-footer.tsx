import { MascotReference } from '../illustrations/mascot-reference';

/** Project identity and credits shared by Welcome and the workspace. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-main">
          <MascotReference scene="footer" className="site-footer-mascot" />
          <div className="site-footer-identity">
            <p className="site-footer-brand"><span aria-hidden="true">✳</span> BU GWA Calculator</p>
            <p className="site-footer-description">Unofficial academic planning tool for Bueño students.</p>
            <a className="site-footer-credit" href="https://github.com/tsugumii21" target="_blank" rel="noopener noreferrer">Built by Allen&nbsp;Del&nbsp;Valle</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
