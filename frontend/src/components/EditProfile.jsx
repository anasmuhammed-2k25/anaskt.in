import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaSave } from 'react-icons/fa';
import { useProfile } from '../ProfileContext';
import './Dashboard/dashboard.css';

import { API_URL, apiFetch } from '../api';

const EditProfile = () => {
  const navigate = useNavigate();
  const { profile, refreshProfile } = useProfile();
  const [form, setForm] = useState({ ...profile });
  const [heroFile, setHeroFile] = useState(null);
  const [aboutFile, setAboutFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    setForm((prev) => ({ ...prev, ...profile }));
  }, [profile]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus('');

    try {
      const fd = new FormData();
      [
        'name',
        'role',
        'heroTagline',
        'heroImage',
        'aboutBio',
        'aboutImage',
        'yearsExp',
        'projectsCount',
        'commitment',
        'resumeUrl',
        'email',
        'phone',
        'location',
        'github',
        'linkedin',
      ].forEach((k) => fd.append(k, form[k] || ''));

      if (heroFile) fd.append('heroImage', heroFile);
      if (aboutFile) fd.append('aboutImage', aboutFile);
      if (resumeFile) fd.append('resume', resumeFile);

      const res = await apiFetch(`${API_URL}/profile`, {
        method: 'PUT',
        body: fd,
      });
      const data = await res.json();

      if (res.ok && data?.success) {
        refreshProfile();
        setStatus('Site profile updated live!');
      } else {
        setStatus(data?.message || 'Failed to update profile.');
      }
    } catch {
      setStatus('Backend not reachable. Start backend server to save changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <button className="back-btn" onClick={() => navigate('/admin')}>
          <FaArrowLeft /> Back to Dashboard
        </button>
        <h1>
          Site <span>Profile &amp; Content</span>
        </h1>
        <p>Dynamically manage Hero, About, Resume PDF, and Contact details</p>
      </div>

      <div className="dashboard-list-container">
        <form className="dashboard-list-item dashboard-edit-form" onSubmit={handleSave}>
          <div className="dashboard-edit-row">
            <div style={{ flex: 1, minWidth: 240 }}>
              <label className="dashboard-field-label">Full Name</label>
              <input
                className="dashboard-edit-input"
                value={form.name || ''}
                onChange={(e) => handleChange('name', e.target.value)}
              />
            </div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <label className="dashboard-field-label">Role / Title</label>
              <input
                className="dashboard-edit-input"
                value={form.role || ''}
                onChange={(e) => handleChange('role', e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="dashboard-field-label">Hero Tagline</label>
            <textarea
              className="dashboard-edit-input"
              value={form.heroTagline || ''}
              onChange={(e) => handleChange('heroTagline', e.target.value)}
            />
          </div>

          <div>
            <label className="dashboard-field-label">About Bio</label>
            <textarea
              className="dashboard-edit-input"
              value={form.aboutBio || ''}
              onChange={(e) => handleChange('aboutBio', e.target.value)}
            />
          </div>

          <div className="dashboard-edit-row">
            <div style={{ flex: 1, minWidth: 160 }}>
              <label className="dashboard-field-label">Years Exp</label>
              <input
                className="dashboard-edit-input"
                value={form.yearsExp || ''}
                onChange={(e) => handleChange('yearsExp', e.target.value)}
              />
            </div>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label className="dashboard-field-label">Projects Count</label>
              <input
                className="dashboard-edit-input"
                value={form.projectsCount || ''}
                onChange={(e) => handleChange('projectsCount', e.target.value)}
              />
            </div>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label className="dashboard-field-label">Commitment</label>
              <input
                className="dashboard-edit-input"
                value={form.commitment || ''}
                onChange={(e) => handleChange('commitment', e.target.value)}
              />
            </div>
          </div>

          <div className="dashboard-edit-row">
            <div style={{ flex: 1, minWidth: 240 }}>
              <label className="dashboard-field-label">Email</label>
              <input
                className="dashboard-edit-input"
                value={form.email || ''}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <label className="dashboard-field-label">Phone</label>
              <input
                className="dashboard-edit-input"
                value={form.phone || ''}
                onChange={(e) => handleChange('phone', e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="dashboard-field-label">Location</label>
            <input
              className="dashboard-edit-input"
              value={form.location || ''}
              onChange={(e) => handleChange('location', e.target.value)}
            />
          </div>

          <div className="dashboard-edit-row">
            <div style={{ flex: 1, minWidth: 240 }}>
              <label className="dashboard-field-label">GitHub URL</label>
              <input
                className="dashboard-edit-input"
                value={form.github || ''}
                onChange={(e) => handleChange('github', e.target.value)}
              />
            </div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <label className="dashboard-field-label">LinkedIn URL</label>
              <input
                className="dashboard-edit-input"
                value={form.linkedin || ''}
                onChange={(e) => handleChange('linkedin', e.target.value)}
              />
            </div>
          </div>

          <div className="dashboard-edit-row">
            <div style={{ flex: 1, minWidth: 220 }}>
              <label className="dashboard-field-label">Upload New Hero Portrait</label>
              <input
                type="file"
                accept="image/*"
                className="dashboard-edit-input"
                onChange={(e) => setHeroFile(e.target.files[0] || null)}
              />
            </div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <label className="dashboard-field-label">Upload New About Portrait</label>
              <input
                type="file"
                accept="image/*"
                className="dashboard-edit-input"
                onChange={(e) => setAboutFile(e.target.files[0] || null)}
              />
            </div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <label className="dashboard-field-label">Upload New Resume PDF</label>
              <input
                type="file"
                accept=".pdf"
                className="dashboard-edit-input"
                onChange={(e) => setResumeFile(e.target.files[0] || null)}
              />
            </div>
          </div>

          <div className="dashboard-edit-actions">
            <button type="submit" className="dashboard-save-btn" disabled={saving}>
              <FaSave style={{ marginRight: 8 }} />
              {saving ? 'Saving...' : 'Save Live Changes'}
            </button>
          </div>

          {status && (
            <p style={{ color: status.includes('live') ? '#22c55e' : '#f87171', margin: 0 }}>
              {status}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
