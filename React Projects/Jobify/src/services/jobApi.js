import axios from 'axios';
import sampleJobs from '../data/sampleJobs';

const REMOTIVE_API_URL = 'https://remotive.com/api/remote-jobs';

/**
 * Convert HTML strings from the Remotive API into clean, readable plain text
 * without injecting raw HTML into the DOM.
 */
function stripHtml(html) {
  if (!html) return '';
  if (typeof window !== 'undefined' && window.DOMParser) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return (doc.body.textContent || '').replace(/\s+\n/g, '\n').trim();
  }
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function formatJobType(jobType) {
  if (!jobType) return 'Full-Time';
  return jobType
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function normalizeRemotiveJob(job) {
  const plainDescription = stripHtml(job.description);
  const shortDescription =
    plainDescription.length > 160
      ? `${plainDescription.slice(0, 157).trim()}...`
      : plainDescription || 'View full job details for role requirements and responsibilities.';

  return {
    id: String(job.id),
    title: job.title || 'Untitled Role',
    company: job.company_name || 'Unknown Company',
    companyLogo: job.company_logo || '',
    location: job.candidate_required_location || 'Remote',
    category: job.category || 'General',
    jobType: formatJobType(job.job_type),
    salary: job.salary || 'Not specified',
    tags: Array.isArray(job.tags) ? job.tags.slice(0, 6) : [],
    publishedAt: job.publication_date ? job.publication_date.slice(0, 10) : '',
    url: job.url || 'https://remotive.com/remote-jobs',
    shortDescription,
    description: plainDescription || 'No detailed description provided by the employer.',
  };
}

/**
 * Fetch remote job listings from the public Remotive API using Axios.
 * Falls back to local sample jobs if the API fails or is unreachable.
 */
export async function fetchJobs(searchQuery = '') {
  try {
    const params = { limit: 40 };
    if (searchQuery.trim()) {
      params.search = searchQuery.trim();
    }

    const response = await axios.get(REMOTIVE_API_URL, {
      params,
      timeout: 10000,
    });

    const apiJobs = response?.data?.jobs;
    if (!Array.isArray(apiJobs) || apiJobs.length === 0) {
      return {
        jobs: [],
        usingFallback: false,
        error: null,
      };
    }

    return {
      jobs: apiJobs.map(normalizeRemotiveJob),
      usingFallback: false,
      error: null,
    };
  } catch (error) {
    // Filter sample jobs by keyword if a search query was provided
    const query = searchQuery.trim().toLowerCase();
    const fallbackJobs = query
      ? sampleJobs.filter(
          (job) =>
            job.title.toLowerCase().includes(query) ||
            job.company.toLowerCase().includes(query) ||
            job.category.toLowerCase().includes(query) ||
            job.tags.some((tag) => tag.toLowerCase().includes(query))
        )
      : sampleJobs;

    return {
      jobs: fallbackJobs,
      usingFallback: true,
      error: error?.message || 'Unable to reach Remotive API. Showing sample jobs instead.',
    };
  }
}
