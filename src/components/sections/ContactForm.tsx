import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, CircleCheck } from 'lucide-react';
import { contactConfig, siteConfig } from '../../config/site';
import { services } from '../../data/services';

type Fields = {
  name: string;
  email: string;
  company: string;
  team: string;
  budget: string;
  service: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const initial: Fields = {
  name: '',
  email: '',
  company: '',
  team: '',
  budget: '',
  service: '',
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Please tell us your name.';
  if (!v.email.trim()) e.email = 'Please add your work email.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address doesn’t look quite right.';
  if (!v.message.trim()) e.message = 'Tell us a little about the project or workflow you have in mind.';
  else if (v.message.trim().length < 20)
    e.message = 'A sentence or two helps us give you a useful reply.';
  return e;
}

export function ContactForm() {
  const [values, setValues] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const set = (key: keyof Fields, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(found) as (keyof Fields)[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const subject = `Project inquiry — ${values.company.trim() || values.name.trim()}`;
    const lines = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : '',
      values.team ? `Team size: ${values.team}` : '',
      values.budget ? `Budget range: ${values.budget}` : '',
      values.service ? `Interested in: ${values.service}` : '',
      '',
      'About the project:',
      values.message.trim(),
    ].filter((line) => line !== '');

    const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    setMailtoHref(href);
    setSent(true);
    window.location.href = href;
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setSent(false);
    setMailtoHref('');
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('input')?.focus());
  };

  if (sent) {
    return (
      <div className="contact-form contact-form--sent" role="status" aria-live="polite">
        <span className="sent-icon" aria-hidden="true">
          <CircleCheck size={28} />
        </span>
        <h3>Your brief is ready in your email app.</h3>
        <p>
          We&rsquo;ve prefilled a message to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{' '}
          with your details. If nothing opened, use the button below or email us directly.
        </p>
        <div className="sent-actions">
          <a className="btn btn--primary btn--md" href={mailtoHref}>
            Open the prefilled email
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button type="button" className="btn btn--ghost btn--md" onClick={reset}>
            Write another message
          </button>
        </div>
        <p className="form-note">Nothing is sent automatically — your email app sends it when you choose to.</p>
      </div>
    );
  }

  const fieldError = (key: keyof Fields) =>
    errors[key] ? (
      <p className="field-error" id={`${key}-error`} role="alert">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form className="contact-form" ref={formRef} onSubmit={onSubmit} noValidate aria-label="Project inquiry">
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => set('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            placeholder="Alex Morgan"
          />
          {fieldError('name')}
        </div>
        <div className="field">
          <label htmlFor="cf-email">
            Work email <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => set('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="alex@company.com"
          />
          {fieldError('email')}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-company">Company</label>
          <input
            id="cf-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => set('company', e.target.value)}
            placeholder="Company or team"
          />
        </div>
        <div className="field">
          <label htmlFor="cf-team">Team size</label>
          <select id="cf-team" name="team" value={values.team} onChange={(e) => set('team', e.target.value)}>
            <option value="">Select…</option>
            {contactConfig.teamSizes.map((size) => (
              <option key={size} value={size}>
                {size} people
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-service">What do you need?</label>
          <select
            id="cf-service"
            name="service"
            value={values.service}
            onChange={(e) => set('service', e.target.value)}
          >
            <option value="">Select a service…</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet — help me scope it</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="cf-budget">Budget range</label>
          <select
            id="cf-budget"
            name="budget"
            value={values.budget}
            onChange={(e) => set('budget', e.target.value)}
          >
            <option value="">Select…</option>
            {contactConfig.budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-message">
          What are you looking to build or improve? <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : 'message-hint'}
          placeholder="e.g. We need a customer portal for our field teams, or an AI assistant that checks invoices against purchase orders before they are entered into the ERP."
        />
        {errors.message ? (
          fieldError('message')
        ) : (
          <p className="field-hint" id="message-hint">
            Goals, users, current tools, rough scope or volume, and where the work gets stuck are all useful.
          </p>
        )}
      </div>

      <div className="form-submit">
        <button type="submit" className="btn btn--primary btn--lg">
          Send the brief
          <ArrowUpRight size={17} aria-hidden="true" />
        </button>
        <p className="form-note">
          Opens your email app with everything prefilled. We usually reply within two business days.
        </p>
      </div>
    </form>
  );
}
