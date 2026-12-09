'use client';

import { useState, type FormEvent } from 'react';
import { targetSectors } from '@/lib/eitex';
import { useLanguage } from '@/components/LanguageProvider';

const fields = [
  { name: 'name', label: 'name', placeholder: 'namePlaceholder', autoComplete: 'name', required: true },
  { name: 'company', label: 'company', placeholder: 'companyPlaceholder', autoComplete: 'organization', required: true },
  { name: 'position', label: 'position', placeholder: 'positionPlaceholder', autoComplete: 'organization-title', required: true },
  { name: 'phone', label: 'phone', placeholder: 'phonePlaceholder', autoComplete: 'tel', required: true },
  { name: 'email', label: 'email', placeholder: 'emailPlaceholder', autoComplete: 'email', required: true },
] as const;

export default function LeadForm() {
  const { copy, language } = useLanguage();
  const page = copy.contactPage;
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [rateLimited, setRateLimited] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending') return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState('sending');
    setMessage('');
    setRateLimited(false);
    try {
      const response = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await response.json() as { message?: string };
      if (!response.ok) {
        setRateLimited(response.status === 429);
        throw new Error(result.message || page.error);
      }
      form.reset();
      setState('success');
    } catch (error) {
      setState('error');
      setMessage(error instanceof Error ? error.message : page.error);
    }
  }

  return (
    <form className="lead-glass" onSubmit={submit} aria-label={page.formLabel}>
      <div className="lead-glass-shine" aria-hidden="true" />
      <div className="lead-form-head">
        <div><p className="eyebrow">{page.formEyebrow}</p><h2>{page.formTitle}</h2></div>
        <span className="lead-form-mark" aria-hidden="true">✳</span>
      </div>
      <p className="lead-form-caption">{page.formCaption}</p>
      <div className="lead-form-grid">
        {fields.map((field) => <label className="lead-field" key={field.name}>
          <span>{page[field.label]} <span aria-hidden="true">*</span></span>
          <input name={field.name} type={field.name === 'email' ? 'email' : field.name === 'phone' ? 'tel' : 'text'} dir={field.name === 'email' || field.name === 'phone' ? 'ltr' : undefined} placeholder={page[field.placeholder]} autoComplete={field.autoComplete} required={field.required} maxLength={field.name === 'phone' ? 30 : field.name === 'email' ? 254 : 120} />
        </label>)}
        <label className="lead-field">
          <span>{page.sector} <span aria-hidden="true">*</span></span>
          <select name="sector" defaultValue="" required>
            <option value="" disabled>{page.sectorPlaceholder}</option>
            {targetSectors.map((sector, index) => <option key={sector} value={sector}>{copy.data.targetSectors[index]}</option>)}
          </select>
        </label>
        <label className="lead-field lead-field-full">
          <span>{page.message} <span aria-hidden="true">*</span></span>
          <textarea name="message" placeholder={page.messagePlaceholder} minLength={10} maxLength={3000} required rows={5} />
        </label>
        <label className="lead-honeypot" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="lead-form-actions">
        <button className="lead-submit" type="submit" disabled={state === 'sending'}>{state === 'sending' ? page.sending : page.send} <span aria-hidden="true">↗</span></button>
        <span>{page.privacy}</span>
      </div>
      <p className={`lead-feedback ${state}`} role="status" aria-live="polite">
        {state === 'success' ? page.success : state === 'error' ? (language === 'ar' ? (rateLimited ? page.wait : page.error) : message) : ''}
      </p>
    </form>
  );
}
