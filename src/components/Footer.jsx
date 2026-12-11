
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <Link to="/" className="footer-logo">
          JOB<span>IFY.</span>
        </Link>

        <p className="footer-tagline">
          Discover. Apply. Grow.
        </p>

        <div className="footer-divider"></div>

        <p className="footer-copyright">
          © 2026 JOBIFY. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
