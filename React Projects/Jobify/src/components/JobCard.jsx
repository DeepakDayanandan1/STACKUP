import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';

export default function JobCard({ job }) {
  const { isJobSaved, toggleSaveJob, hasApplied } = useJobs();
  const saved = isJobSaved(job.id);
  const applied = hasApplied(job.id);

  return (
    <article className="job-card card">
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
          className={`btn btn-sm ${saved ? 'btn-saved' : 'btn-outline'}`}
          onClick={() => toggleSaveJob(job)}
          aria-pressed={saved}
        >
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      <p className="job-summary">{job.shortDescription}</p>

      {job.tags?.length > 0 && (
        <div className="tag-list">
          {job.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="job-card-actions">
        <span className="category-tag">{job.category}</span>
        <div>
          {applied && (
            <span className="status-label" style={{ marginRight: '0.6rem' }}>
              Submitted
            </span>
          )}
          <Link to={`/jobs/${job.id}`} className="text-link">
            View details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
