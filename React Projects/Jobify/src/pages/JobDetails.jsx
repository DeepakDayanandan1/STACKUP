import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import Loading from '../components/Loading';

export default function JobDetails() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const { getJobById, loading, isJobSaved, toggleSaveJob, hasApplied, submitApplication } =
    useJobs();

  const job = getJobById(id);

  const [formData, setFormData] = useState({
    applicantName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    portfolioLink: user?.portfolioUrl || '',
    coverNote: '',
  });
  const [formError, setFormError] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  if (loading && !job) {
    return (
      <section className="container section">
        <Loading message="Loading job details..." />
      </section>
    );
  }

  if (!job) {
    return (
      <section className="container section">
        <div className="empty-state card">
          <h2>Job Not Found</h2>
          <p className="muted">
            This job listing may have expired or is not available in the current session.
          </p>
          <Link to="/jobs" className="btn btn-primary">
            Back to Jobs
          </Link>
        </div>
      </section>
    );
  }

  const saved = isJobSaved(job.id);
  const alreadyApplied = hasApplied(job.id);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplicationSubmit = (event) => {
    event.preventDefault();
    setFormError('');

    const { applicantName, email, phone, portfolioLink, coverNote } = formData;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const urlPattern = /^https?:\/\/.+/i;

    if (applicantName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    if (!urlPattern.test(portfolioLink.trim())) {
      setFormError('Please enter a valid resume or portfolio URL starting with http:// or https://');
      return;
    }

    submitApplication({
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      location: job.location,
      jobUrl: job.url,
      applicantName: applicantName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      portfolioLink: portfolioLink.trim(),
      coverNote: coverNote.trim(),
    });

    setSubmittedSuccess(true);
  };

  return (
    <section className="container section">
      <Link to="/jobs" className="back-link">
        &larr; Back to all jobs
      </Link>

      <div className="details-layout">
        <div className="details-main card">
          <div className="details-header">
            <div>
              <span className="category-tag">{job.category}</span>
              <h1>{job.title}</h1>
              <p className="job-meta-line">{job.company}</p>
            </div>

            <div className="details-actions">
              <button
                type="button"
                className={`btn ${saved ? 'btn-saved' : 'btn-outline'}`}
                onClick={() => toggleSaveJob(job)}
              >
                {saved ? 'Saved' : 'Save Job'}
              </button>
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                View Original Posting
              </a>
            </div>
          </div>

          <div className="details-meta">
            <span>Location: {job.location}</span>
            <span>Type: {job.jobType}</span>
            <span>Salary: {job.salary}</span>
            {job.publishedAt && <span>Posted: {job.publishedAt}</span>}
          </div>

          {job.tags?.length > 0 && (
            <div className="tag-list">
              {job.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="details-description">
            <h2>Job Description</h2>
            {job.description.split('\n').map((paragraph, idx) =>
              paragraph.trim() ? <p key={idx}>{paragraph}</p> : null
            )}
          </div>
        </div>

        <aside className="details-sidebar card">
          <h2>Demo Application Form</h2>
          <p className="muted small-text">
            This form saves a demo application locally in your browser. To apply for the real job,
            use the <strong>View Original Posting</strong> button.
          </p>

          {submittedSuccess || alreadyApplied ? (
            <div className="alert alert-success">
              <strong>Application Submitted (Demo)</strong>
              <p>Your demo application for this role has been recorded in My Applications.</p>
              {isAuthenticated ? (
                <Link to="/applications" className="btn btn-primary btn-sm">
                  View My Applications
                </Link>
              ) : (
                <Link to="/login" className="btn btn-primary btn-sm">
                  Login to View Applications
                </Link>
              )}
            </div>
          ) : (
            <form onSubmit={handleApplicationSubmit} noValidate>
              {formError && (
                <div className="alert alert-error" role="alert">
                  {formError}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="app-name">Full Name *</label>
                <input
                  id="app-name"
                  name="applicantName"
                  type="text"
                  value={formData.applicantName}
                  onChange={handleChange}
                  placeholder="Alex Morgan"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="app-email">Email Address *</label>
                <input
                  id="app-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="app-phone">Phone Number *</label>
                <input
                  id="app-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 555-0199"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="app-portfolio">Resume or Portfolio URL *</label>
                <input
                  id="app-portfolio"
                  name="portfolioLink"
                  type="url"
                  value={formData.portfolioLink}
                  onChange={handleChange}
                  placeholder="https://github.com/your-profile"
                />
              </div>

              <div className="form-group">
                <label htmlFor="app-note">Short Note (Optional)</label>
                <textarea
                  id="app-note"
                  name="coverNote"
                  rows="3"
                  value={formData.coverNote}
                  onChange={handleChange}
                  placeholder="Why are you interested in this role?"
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                Submit Demo Application
              </button>
            </form>
          )}
        </aside>
      </div>
    </section>
  );
}
