import React, { useState } from 'react';
import { validateEmail, validatePhone, validateUrl } from '../../utils/validation.js';

/**
 * Personal info section: name, title, email, phone, city, LinkedIn, GitHub/portfolio.
 * Includes live validation for email, phone, and profile URLs.
 */
export function PersonalInfoForm({ data, onChange }) {
  const [touched, setTouched] = useState({});

  const updateField = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const markTouched = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const emailError = touched.email || data.email ? validateEmail(data.email) : '';
  const phoneError = touched.phone || data.phone ? validatePhone(data.phone) : '';
  const linkedinError = touched.linkedin || data.linkedin ? validateUrl(data.linkedin) : '';
  const githubError = touched.github || data.github ? validateUrl(data.github) : '';

  return (
    <div className="form-grid">
      <div className="field">
        <label className="field-label" htmlFor="personal-name">
          Full Name
        </label>
        <input
          id="personal-name"
          type="text"
          className="input"
          value={data.name}
          placeholder="e.g., Aarav Mehta"
          autoComplete="name"
          onChange={(e) => updateField('name', e.target.value)}
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor="personal-title">
          Professional Title
        </label>
        <input
          id="personal-title"
          type="text"
          className="input"
          value={data.title}
          placeholder="e.g., Frontend Software Engineer"
          autoComplete="organization-title"
          onChange={(e) => updateField('title', e.target.value)}
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor="personal-email">
          Email Address
        </label>
        <input
          id="personal-email"
          type="email"
          className="input"
          value={data.email}
          placeholder="name@example.com"
          autoComplete="email"
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? 'personal-email-err' : undefined}
          onBlur={() => markTouched('email')}
          onChange={(e) => updateField('email', e.target.value)}
        />
        {emailError && (
          <span id="personal-email-err" className="field-error" role="alert">
            {emailError}
          </span>
        )}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="personal-phone">
          Phone Number
        </label>
        <input
          id="personal-phone"
          type="tel"
          className="input"
          value={data.phone}
          placeholder="+1 (415) 890-3412"
          autoComplete="tel"
          aria-invalid={Boolean(phoneError)}
          aria-describedby={phoneError ? 'personal-phone-err' : undefined}
          onBlur={() => markTouched('phone')}
          onChange={(e) => updateField('phone', e.target.value)}
        />
        {phoneError && (
          <span id="personal-phone-err" className="field-error" role="alert">
            {phoneError}
          </span>
        )}
      </div>

      <div className="field">
        <label className="field-label" htmlFor="personal-city">
          City / Location
        </label>
        <input
          id="personal-city"
          type="text"
          className="input"
          value={data.city}
          placeholder="e.g., San Francisco, CA"
          onChange={(e) => updateField('city', e.target.value)}
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor="personal-linkedin">
          LinkedIn URL
        </label>
        <input
          id="personal-linkedin"
          type="url"
          className="input"
          value={data.linkedin}
          placeholder="https://linkedin.com/in/username"
          aria-invalid={Boolean(linkedinError)}
          aria-describedby={linkedinError ? 'personal-linkedin-err' : undefined}
          onBlur={() => markTouched('linkedin')}
          onChange={(e) => updateField('linkedin', e.target.value)}
        />
        {linkedinError && (
          <span id="personal-linkedin-err" className="field-error" role="alert">
            {linkedinError}
          </span>
        )}
      </div>

      <div className="field field-full">
        <label className="field-label" htmlFor="personal-github">
          GitHub / Portfolio URL
        </label>
        <input
          id="personal-github"
          type="url"
          className="input"
          value={data.github}
          placeholder="https://github.com/username or https://yourportfolio.dev"
          aria-invalid={Boolean(githubError)}
          aria-describedby={githubError ? 'personal-github-err' : undefined}
          onBlur={() => markTouched('github')}
          onChange={(e) => updateField('github', e.target.value)}
        />
        {githubError && (
          <span id="personal-github-err" className="field-error" role="alert">
            {githubError}
          </span>
        )}
      </div>
    </div>
  );
}
