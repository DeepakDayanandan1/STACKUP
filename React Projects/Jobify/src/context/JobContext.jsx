import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchJobs } from '../services/jobApi';
import sampleJobs from '../data/sampleJobs';

const JobContext = createContext(null);

const SAVED_JOBS_KEY = 'jobify_saved_jobs';
const APPLICATIONS_KEY = 'jobify_applications';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function JobProvider({ children }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const [savedJobs, setSavedJobs] = useState(() => readJson(SAVED_JOBS_KEY, []));
  const [applications, setApplications] = useState(() => readJson(APPLICATIONS_KEY, []));

  useEffect(() => {
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(savedJobs));
  }, [savedJobs]);

  useEffect(() => {
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
  }, [applications]);

  const loadJobs = useCallback(async (searchQuery = '') => {
    setLoading(true);
    setError(null);
    const result = await fetchJobs(searchQuery);
    setJobs(result.jobs);
    setUsingFallback(result.usingFallback);
    setError(result.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    let ignore = false;

    async function initJobs() {
      const result = await fetchJobs();
      if (!ignore) {
        setJobs(result.jobs);
        setUsingFallback(result.usingFallback);
        setError(result.error);
        setLoading(false);
      }
    }

    initJobs();
    return () => {
      ignore = true;
    };
  }, []);

  const isJobSaved = (jobId) => savedJobs.some((item) => item.id === String(jobId));

  const toggleSaveJob = (job) => {
    setSavedJobs((prev) => {
      const exists = prev.some((item) => item.id === job.id);
      if (exists) {
        return prev.filter((item) => item.id !== job.id);
      }
      return [job, ...prev];
    });
  };

  const removeSavedJob = (jobId) => {
    setSavedJobs((prev) => prev.filter((item) => item.id !== String(jobId)));
  };

  const hasApplied = (jobId) => applications.some((app) => app.jobId === String(jobId));

  const submitApplication = (applicationData) => {
    const newApplication = {
      id: `app-${Date.now()}`,
      status: 'Submitted',
      appliedAt: new Date().toISOString().slice(0, 10),
      ...applicationData,
    };
    setApplications((prev) => [newApplication, ...prev]);
    return newApplication;
  };

  const getJobById = (id) => {
    const targetId = String(id);
    return (
      jobs.find((job) => job.id === targetId) ||
      savedJobs.find((job) => job.id === targetId) ||
      sampleJobs.find((job) => job.id === targetId) ||
      null
    );
  };

  return (
    <JobContext.Provider
      value={{
        jobs,
        loading,
        error,
        usingFallback,
        loadJobs,
        savedJobs,
        isJobSaved,
        toggleSaveJob,
        removeSavedJob,
        applications,
        hasApplied,
        submitApplication,
        getJobById,
      }}
    >
      {children}
    </JobContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useJobs() {
  const ctx = useContext(JobContext);
  if (!ctx) {
    throw new Error('useJobs must be used inside a JobProvider');
  }
  return ctx;
}
