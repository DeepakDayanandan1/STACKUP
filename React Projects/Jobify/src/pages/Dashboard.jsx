import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { jobs, savedJobs, applications } = useJobs();

  return (
    <section className="container section">
      <div className="section-header">
        <div>
          <h1>Welcome back, {user?.name}</h1>
          <p className="muted">Here is an overview of your job search activity.</p>
        </div>
        <Link to="/profile" className="btn btn-outline">
          Edit Profile
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card card">
          <span className="stat-label">Saved Jobs</span>
          <strong className="stat-value">{savedJobs.length}</strong>
          <Link to="/saved" className="text-link small-text">
            Manage saved jobs &rarr;
          </Link>
        </div>

        <div className="stat-card card">
          <span className="stat-label">Submitted Applications</span>
          <strong className="stat-value">{applications.length}</strong>
          <Link to="/applications" className="text-link small-text">
            View applications &rarr;
          </Link>
        </div>

        <div className="stat-card card">
          <span className="stat-label">Jobs Available</span>
          <strong className="stat-value">{jobs.length}</strong>
          <Link to="/jobs" className="text-link small-text">
            Explore openings &rarr;
          </Link>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h2>Applicant Summary</h2>
          <dl className="profile-summary">
            <div>
              <dt>Name</dt>
              <dd>{user?.name}</dd>
            </div>
            <div>
              <dt>Headline</dt>
              <dd>{user?.headline || 'Not set'}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{user?.location || 'Not set'}</dd>
            </div>
            <div>
              <dt>Skills</dt>
              <dd>{user?.skills || 'Not set'}</dd>
            </div>
          </dl>
        </div>

        <div className="card">
          <h2>Recent Applications</h2>
          {applications.length === 0 ? (
            <p className="muted">You have not submitted any demo applications yet.</p>
          ) : (
            <ul className="recent-list">
              {applications.slice(0, 4).map((app) => (
                <li key={app.id}>
                  <div>
                    <Link to={`/jobs/${app.jobId}`}>{app.jobTitle}</Link>
                    <span className="muted"> — {app.company}</span>
                  </div>
                  <span className="status-label">{app.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
