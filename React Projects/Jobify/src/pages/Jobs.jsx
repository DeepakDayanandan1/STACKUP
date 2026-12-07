import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import SearchBar from '../components/SearchBar';
import FilterSidebar from '../components/FilterSidebar';
import JobCard from '../components/JobCard';
import Loading from '../components/Loading';

export default function Jobs() {
  const { jobs, loading, error, usingFallback, loadJobs } = useJobs();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('search') || '';

  const [keyword, setKeyword] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setKeyword(urlQuery);
  }

  const categories = useMemo(() => {
    const unique = new Set(jobs.map((job) => job.category).filter(Boolean));
    return ['All', ...Array.from(unique).sort()];
  }, [jobs]);

  const locations = useMemo(() => {
    const unique = new Set(jobs.map((job) => job.location).filter(Boolean));
    return ['All', ...Array.from(unique).sort()];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const term = keyword.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesCategory =
        selectedCategory === 'All' || job.category === selectedCategory;
      const matchesLocation =
        selectedLocation === 'All' || job.location === selectedLocation;
      const matchesKeyword =
        !term ||
        job.title.toLowerCase().includes(term) ||
        job.company.toLowerCase().includes(term) ||
        job.shortDescription.toLowerCase().includes(term) ||
        job.tags.some((tag) => tag.toLowerCase().includes(term));

      return matchesCategory && matchesLocation && matchesKeyword;
    });
  }, [jobs, keyword, selectedCategory, selectedLocation]);

  const handleSearchSubmit = (value) => {
    const trimmed = value.trim();
    if (trimmed) {
      setSearchParams({ search: trimmed });
    } else {
      setSearchParams({});
    }
    loadJobs(trimmed);
  };

  const resetAll = () => {
    setKeyword('');
    setSelectedCategory('All');
    setSelectedLocation('All');
    setSearchParams({});
    loadJobs('');
  };

  return (
    <section className="container section">
      <div className="page-header">
        <h1>Explore Remote Jobs</h1>
        <p className="muted">
          Search by keyword and narrow results by category or required location.
        </p>
      </div>

      <div className="jobs-search-wrap">
        <SearchBar
          value={keyword}
          onChange={setKeyword}
          onSubmit={handleSearchSubmit}
          placeholder="Search title, company, or skill tag..."
        />
      </div>

      {usingFallback && error && (
        <div className="alert alert-warning" role="status">
          <span>
            Live API unavailable ({error}). Showing built-in sample jobs for demonstration.
          </span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => loadJobs(keyword)}
          >
            Retry API
          </button>
        </div>
      )}

      <div className="jobs-layout">
        <FilterSidebar
          categories={categories}
          locations={locations}
          selectedCategory={selectedCategory}
          selectedLocation={selectedLocation}
          onCategoryChange={setSelectedCategory}
          onLocationChange={setSelectedLocation}
          onReset={() => {
            setSelectedCategory('All');
            setSelectedLocation('All');
          }}
        />

        <div className="jobs-results">
          {loading ? (
            <Loading message="Loading job listings..." />
          ) : (
            <>
              <div className="results-bar">
                <p className="muted">
                  Showing <strong>{filteredJobs.length}</strong>{' '}
                  {filteredJobs.length === 1 ? 'job' : 'jobs'}
                </p>
              </div>

              {filteredJobs.length === 0 ? (
                <div className="empty-state card">
                  <h3>No matching jobs found</h3>
                  <p className="muted">
                    Try another keyword or clear your category and location filters.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={resetAll}>
                    Clear Search &amp; Filters
                  </button>
                </div>
              ) : (
                <div className="jobs-grid">
                  {filteredJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
