import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    headline: user?.headline || '',
    skills: user?.skills || '',
    portfolioUrl: user?.portfolioUrl || '',
    bio: user?.bio || '',
  });
  const [savedMessage, setSavedMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSavedMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setSavedMessage('');

    if (formData.name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }

    updateProfile({
      ...formData,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      location: formData.location.trim(),
      headline: formData.headline.trim(),
      skills: formData.skills.trim(),
      portfolioUrl: formData.portfolioUrl.trim(),
      bio: formData.bio.trim(),
    });

    setSavedMessage('Profile updated in local demo storage.');
  };

  return (
    <section className="container section">
      <div className="page-header">
        <h1>Applicant Profile</h1>
        <p className="muted">
          Update your basic applicant details for this frontend demonstration.
        </p>
      </div>

      <div className="profile-card card">
        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}
        {savedMessage && (
          <div className="alert alert-success" role="status">
            {savedMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="profile-name">Full Name *</label>
              <input
                id="profile-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-email">Email Address</label>
              <input
                id="profile-email"
                name="email"
                type="email"
                value={formData.email}
                disabled
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-phone">Phone Number</label>
              <input
                id="profile-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 555-0199"
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-location">Preferred Location</label>
              <input
                id="profile-location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                placeholder="Remote / Worldwide"
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-headline">Professional Headline</label>
              <input
                id="profile-headline"
                name="headline"
                type="text"
                value={formData.headline}
                onChange={handleChange}
                placeholder="React Frontend Developer"
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-portfolio">Portfolio / GitHub URL</label>
              <input
                id="profile-portfolio"
                name="portfolioUrl"
                type="url"
                value={formData.portfolioUrl}
                onChange={handleChange}
                placeholder="https://github.com/username"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="profile-skills">Key Skills</label>
            <input
              id="profile-skills"
              name="skills"
              type="text"
              value={formData.skills}
              onChange={handleChange}
              placeholder="React, JavaScript, CSS, Axios"
            />
          </div>

          <div className="form-group">
            <label htmlFor="profile-bio">Short Bio</label>
            <textarea
              id="profile-bio"
              name="bio"
              rows="3"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Write a brief summary about yourself..."
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Save Profile
          </button>
        </form>
      </div>
    </section>
  );
}
