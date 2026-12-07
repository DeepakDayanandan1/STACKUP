import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';

export default function SavedJobs() {
  const { savedJobs, removeSavedJob } = useJobs();

  return (
    <section className="container section">
      <div className="section-header">
        <div>
          <h1>Saved Jobs</h1>
          <p className="muted small-text">
            {savedJobs.length} bookmarked {savedJobs.length === 1 ? 'role' : 'roles'}.
          </p>
        </div>
        <Link to="/jobs" className="text-link">
          Browse more jobs &rarr;
        </Link>
      </div>

      {savedJobs.length === 0 ? (
        <div className="empty-state card">
          <h3>No saved jobs yet</h3>
          <p className="muted">
            Click &ldquo;Save&rdquo; on any job listing to bookmark it here.
          </p>
          <Link to="/jobs" className="btn btn-primary">
            Explore Jobs
          </Link>
        </div>
      ) : (
        <div className="jobs-grid">
          {savedJobs.map((job) => (
            <article key={job.id} className="job-card card">
              <div className="job-card-top">
                <div>
                  <h3 className="job-title">
                    <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                  </h3>
                  <p className="job-meta-line">
                    {job.company} &middot; {job.location} &middot; {job.jobType}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => removeSavedJob(job.id)}
                >
                  Remove
                </button>
              </div>

              <p className="job-summary">{job.shortDescription}</p>

              <div className="job-card-actions">
                <span className="category-tag">{job.category}</span>
                <Link to={`/jobs/${job.id}`} className="text-link">
                  View details &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
