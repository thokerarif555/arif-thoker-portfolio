import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { GithubIcon, InstagramIcon } from './SocialIcons';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

const initialForm = {
  name: '',
  email: '',
  projectType: '',
  budget: 'Prefer to discuss',
  description: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const { contact, social } = siteConfig;
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);
  // submitState: null | { type: 'sent' | 'mailto' | 'error', message, mailtoUrl?, draftText? }

  const hasEndpoint = Boolean(contact.formEndpoint && contact.formEndpoint.trim());
  const cleanWhatsapp = (social.whatsappNumber || '').replace(/[^\d]/g, '');

  const validate = (values) => {
    const next = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailRegex.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.projectType) {
      next.projectType = 'Please select a project type.';
    }
    if (!values.description.trim() || values.description.trim().length < 20) {
      next.description = 'Please describe your project (at least 20 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const buildInquiryText = (values) => {
    return [
      `New Project Inquiry — ${siteConfig.brandName}`,
      ``,
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Project Type: ${values.projectType}`,
      `Budget Range: ${values.budget || 'Prefer to discuss'}`,
      ``,
      `Project Description:`,
      values.description.trim(),
    ].join('\n');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(social.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    setSubmitState(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const draftText = buildInquiryText(formData);
    const subject = `Project Inquiry: ${formData.projectType} — ${formData.name.trim()}`;
    const mailtoUrl = `mailto:${social.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(draftText)}`;

    if (hasEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            projectType: formData.projectType,
            budget: formData.budget,
            description: formData.description.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error('Request failed');
        }

        setSubmitState({
          type: 'sent',
          message:
            'Thank you. Your project inquiry has been submitted successfully. I will get back to you soon.',
        });
        setFormData(initialForm);
      } catch {
        setSubmitState({
          type: 'error',
          message:
            'Direct submission could not be completed right now. You can send your validated inquiry directly via email instead.',
          mailtoUrl,
          draftText,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Mailto fallback when no backend form endpoint is configured
    setSubmitState({
      type: 'mailto',
      message:
        'Your inquiry is validated and ready. Because no backend email endpoint is configured yet, this form opens your default email app with the message pre-filled — it cannot send silently from the browser.',
      mailtoUrl,
      draftText,
    });

    try {
      window.location.href = mailtoUrl;
    } catch {
      // User can still use the visible Open Email App / Copy buttons below
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <p className="section-eyebrow">Contact</p>
            <h2 id="contact-heading" className="section-title">
              {contact.heading}
            </h2>
            <p className="section-description">{contact.subheading}</p>
          </header>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-info" delay={60}>
            <div className="contact-channel">
              <div className="contact-channel__left">
                <div className="contact-channel__icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="contact-channel__label">Email</p>
                  <a
                    id="contact-link-email"
                    href={`mailto:${social.email}`}
                    className="contact-channel__value"
                  >
                    {social.email}
                  </a>
                </div>
              </div>
              <button
                id="copy-email-btn"
                type="button"
                className="contact-channel__action"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              id="contact-link-instagram"
              href={social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel__left">
                <div className="contact-channel__icon" aria-hidden="true">
                  <InstagramIcon size={18} />
                </div>
                <div>
                  <p className="contact-channel__label">Instagram</p>
                  <p className="contact-channel__value">{social.instagram.handle}</p>
                </div>
              </div>
              <span className="contact-channel__action">
                <span>Visit</span>
                <ExternalLink size={13} />
              </span>
            </a>

            <a
              id="contact-link-github"
              href={social.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel__left">
                <div className="contact-channel__icon" aria-hidden="true">
                  <GithubIcon size={18} />
                </div>
                <div>
                  <p className="contact-channel__label">GitHub</p>
                  <p className="contact-channel__value">{social.github.username}</p>
                </div>
              </div>
              <span className="contact-channel__action">
                <span>Visit</span>
                <ExternalLink size={13} />
              </span>
            </a>

            {cleanWhatsapp && (
              <a
                id="contact-link-whatsapp"
                href={`https://wa.me/${cleanWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <div className="contact-channel__left">
                  <div className="contact-channel__icon" aria-hidden="true">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <p className="contact-channel__label">WhatsApp</p>
                    <p className="contact-channel__value">Chat directly</p>
                  </div>
                </div>
                <span className="contact-channel__action">
                  <span>Open</span>
                  <ExternalLink size={13} />
                </span>
              </a>
            )}
          </Reveal>

          <Reveal delay={120}>
            <div className="contact-form-card">
              <form id="contact-inquiry-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid form-grid--2" style={{ marginBottom: '18px' }}>
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      className={`form-input ${errors.name ? 'has-error' : ''}`}
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                    />
                    {errors.name && (
                      <p id="error-name" className="form-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                    />
                    {errors.email && (
                      <p id="error-email" className="form-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-grid form-grid--2" style={{ marginBottom: '18px' }}>
                  <div className="form-field">
                    <label htmlFor="contact-project-type" className="form-label">
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      className={`form-select ${errors.projectType ? 'has-error' : ''}`}
                      value={formData.projectType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={
                        errors.projectType ? 'error-project-type' : undefined
                      }
                    >
                      <option value="">Select project type</option>
                      {contact.projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p id="error-project-type" className="form-error" role="alert">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-budget" className="form-label">
                      Budget Range <span>(Optional)</span>
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      className="form-select"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      {contact.budgetRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-field" style={{ marginBottom: '22px' }}>
                  <label htmlFor="contact-description" className="form-label">
                    Project Description
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    placeholder="Briefly describe what you want to build, key goals, or any timeline you have in mind."
                    className={`form-textarea ${errors.description ? 'has-error' : ''}`}
                    value={formData.description}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? 'error-description' : undefined
                    }
                  />
                  {errors.description && (
                    <p id="error-description" className="form-error" role="alert">
                      {errors.description}
                    </p>
                  )}
                </div>

                <button
                  id="contact-submit-btn"
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={submitting}
                >
                  <Send size={15} />
                  <span>
                    {submitting
                      ? 'Sending inquiry...'
                      : hasEndpoint
                      ? 'Send Project Inquiry'
                      : 'Prepare Email Inquiry'}
                  </span>
                </button>

                {!hasEndpoint && (
                  <p className="form-note">
                    Delivery note: No backend email service is connected yet. Submitting validates
                    your details and prepares a pre-filled email draft via your device&apos;s mail
                    app (mailto fallback). You can connect a secure public form endpoint later in{' '}
                    <code>src/data/siteConfig.js</code>.
                  </p>
                )}

                {submitState && (
                  <div
                    id="contact-form-status"
                    className={`form-status ${
                      submitState.type === 'error' ? 'form-status--error' : ''
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    <p>{submitState.message}</p>
                    {submitState.mailtoUrl && (
                      <div className="form-status__actions">
                        <a
                          href={submitState.mailtoUrl}
                          className="btn btn-primary btn-sm"
                        >
                          <Mail size={14} />
                          <span>Open Email App</span>
                        </a>
                        {submitState.draftText && (
                          <button
                            id="copy-inquiry-btn"
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleCopyDraft(submitState.draftText)}
                          >
                            {copiedDraft ? <Check size={14} /> : <Copy size={14} />}
                            <span>{copiedDraft ? 'Message Copied' : 'Copy Message'}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
