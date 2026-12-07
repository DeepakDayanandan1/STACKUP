import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';

export default function MyApplications() {
  const { applications } = useJobs();

  return (
    <section className="container section">
      <div className="section-header">
        <div>
          <h1>My Applications</h1>
          <p className="muted">
            Demo applications submitted through Jobify ({applications.length} total).
          </p>
        </div>
        <Link to="/jobs" className="btn btn-outline">
          Find More Jobs
        </Link>
      </div>

      {applications.length === 0 ? (
        <div className="empty-state card">
          <h3>No applications submitted yet</h3>
          <p className="muted">
            Open any job listing and fill out the demo application form to track it here.
          </p>
          <Link to="/jobs" className="btn btn-primary">
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="stack-list">
          {applications.map((app) => (
            <article key={app.id} className="application-card card">
              <div className="application-top">
                <div>
                  <h3>
                    <Link to={`/jobs/${app.jobId}`}>{app.jobTitle}</Link>
                  </h3>
                  <p className="job-meta-line">
                    {app.company} &middot; {app.location}
                  </p>
                </div>
                <span className="status-label">{app.status}</span>
              </div>

              <div className="application-details">
                <span>Applied on: {app.appliedAt}</span>
                <span>Applicant: {app.applicantName}</span>
                <span>Email: {app.email}</span>
                <span>Phone: {app.phone}</span>
              </div>

              <div className="application-actions">
                <a
                  href={app.portfolioLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  View Submitted Portfolio
                </a>
                {app.jobUrl && (
                  <a
                    href={app.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Original Job Posting
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
