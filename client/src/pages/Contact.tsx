import { useState, useEffect, FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { getContentBySlug } from '../api/client';
import type { ContentPage as ContentPageType } from '../types';

function renderBody(body: string) {
  const lines = body.split('\n');
  const nodes: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('# ')) {
      nodes.push(<h2 key={i} className="mt-8 mb-3 text-lg font-semibold text-surface-900 first:mt-0">{line.slice(2)}</h2>);
      i++;
    } else if (line.startsWith('## ')) {
      nodes.push(<h3 key={i} className="mt-6 mb-2 text-base font-semibold text-surface-900">{line.slice(3)}</h3>);
      i++;
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      const items: ReactNode[] = [];
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) {
        items.push(<li key={i} className="text-surface-600">{lines[i].slice(2)}</li>);
        i++;
      }
      nodes.push(<ul key={i} className="mt-2 list-disc pl-5 space-y-1">{items}</ul>);
    } else if (line.trim() === '') {
      nodes.push(<br key={i} />);
      i++;
    } else {
      nodes.push(<p key={i} className="mt-2 text-surface-600 leading-relaxed">{line.trim()}</p>);
      i++;
    }
  }
  return nodes;
}

export default function Contact() {
  const [content, setContent] = useState<ContentPageType | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    getContentBySlug('contact').then(setContent).catch(() => {});
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: '', email: '', message: '' });
    }, 600);
  };

  return (
    <div className="page-container py-12 lg:py-16 animate-fade-in">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="section-divider mx-auto mb-4" aria-hidden />
          <p className="section-label-accent mb-2">Get in touch</p>
          <h1 className="section-heading mb-4">Contact us</h1>
          <p className="section-subheading max-w-2xl mx-auto">We typically respond within 24 hours. Have a question about our products or need support? We're here to help.</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="card-elevated p-6 lg:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-surface-500">Send a message</h2>
          {sent ? (
            <p className="mt-4 text-surface-600">Thank you. We&apos;ll get back to you shortly.</p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-surface-700">Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="input mt-1"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-surface-700">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="input mt-1"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-surface-700">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="input mt-1 resize-none"
                />
              </div>
              <button type="submit" disabled={sending} className="btn-primary px-4 py-2">
                {sending ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-surface-500">Contact information</h2>
            {content && (
              <div className="prose-content mt-4">
                {renderBody(content.body)}
              </div>
            )}
          </div>
        </div>

        <Link to="/" className="mt-12 inline-block text-sm font-medium text-primary-600 hover:text-primary-700">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
