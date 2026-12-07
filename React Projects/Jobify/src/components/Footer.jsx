import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>Jobify</strong> — Frontend Job Search &amp; Applicant Portal (Demo)
          <p className="footer-note">
            Demo applications are saved locally in your browser. Always apply via the original
            employer posting link.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/jobs">Browse Jobs</Link>
          <Link to="/saved">Saved Jobs</Link>
          <a
            href="https://remotive.com/remote-jobs/api"
            target="_blank"
            rel="noopener noreferrer"
          >
            Powered by Remotive API
          </a>
        </div>
      </div>
    </footer>
  );
}
