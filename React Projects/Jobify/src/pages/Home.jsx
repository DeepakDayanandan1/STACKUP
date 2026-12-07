import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import SearchBar from '../components/SearchBar';
import JobCard from '../components/JobCard';
import Loading from '../components/Loading';

const QUICK_TOPICS = ['React', 'Design', 'Node', 'Marketing', 'Data'];

export default function Home() {
  const { jobs, loading, usingFallback } = useJobs();
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const handleSearch = (query) => {
    const trimmed = query.trim();
    navigate(trimmed ? `/jobs?search=${encodeURIComponent(trimmed)}` : '/jobs');
  };

  const featuredJobs = jobs.slice(0, 6);

  return (
    <div>
      <section className="intro-band">
        <div className="container intro-content">
          <h1>Remote jobs, organized simply.</h1>
          <p className="intro-subtitle">
            Browse open remote roles, save listings to your shortlist, and keep track of demo
            applications in one place.
          </p>

          <SearchBar
            value={keyword}
            onChange={setKeyword}
            onSubmit={handleSearch}
            placeholder="Search by role, company, or skill..."
            buttonLabel="Search jobs"
          />

          <div className="quick-topics">
            <span>Popular searches:</span>
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                className="topic-link"
                onClick={() => handleSearch(topic)}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-header">
          <div>
            <h2>Featured openings</h2>
            <p className="muted small-text">
              {usingFallback
                ? 'Showing sample listings (offline fallback).'
                : `${jobs.length} remote jobs loaded from Remotive.`}
            </p>
          </div>
          <Link to="/jobs" className="text-link">
            See all jobs &rarr;
          </Link>
        </div>

        {loading ? (
          <Loading message="Loading jobs..." />
        ) : featuredJobs.length === 0 ? (
          <div className="empty-state card">
            <h3>No featured jobs available</h3>
            <p className="muted">Visit the Jobs page to search or refresh listings.</p>
            <Link to="/jobs" className="btn btn-primary">
              Go to Jobs
            </Link>
          </div>
        ) : (
          <div className="jobs-grid">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
