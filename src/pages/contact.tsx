import { useState } from 'react';
import { Link } from 'react-router-dom';
import { brand } from '../config/brand';
import { paths } from '../config/navigation';
import { Button, Field, Input, PageIntro, PageShell, Textarea } from '../components/ui';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please enter your name, a valid email address, and your inquiry.');
      setSubmitted(false);
      return;
    }
    setError('');
    setSubmitted(true);
  }

  return (
    <PageShell>
      <nav aria-label="Breadcrumb" className="breadcrumb container">
        <Link to={paths.home}>Home</Link> <span aria-hidden="true">/</span>{' '}
        <span aria-current="page">Contact</span>
      </nav>
      <PageIntro eyebrow="Contact · India-US Cross Border Law" title="Contact">
        <p>
          Reach The Corridor for editorial inquiries, research collaborations, or
          speaker and publication questions.
        </p>
      </PageIntro>
      <div className="container bottom-space">
        <div className="corridor-contact-grid">
          <aside className="submission-aside">
            <p className="eyebrow">Direct email</p>
            <h2>{brand.name}</h2>
            <p>
              For general inquiries, submissions questions, or institutional
              correspondence, write directly to:
            </p>
            <p style={{ marginTop: '1rem' }}>
              <a
                href={`mailto:${brand.contactEmail}`}
                style={{ color: '#ffffff', textDecoration: 'underline' }}
              >
                {brand.contactEmail}
              </a>
            </p>
            <p style={{ marginTop: '1.25rem', fontSize: '0.9rem', opacity: 0.9 }}>
              Online form delivery is currently in preview mode while the
              production email relay is configured. Please use the email address
              above for time-sensitive inquiries.
            </p>
          </aside>

          <form className="submission-form" noValidate onSubmit={handleSubmit}>
            <Field id="contact-name" label="Your name">
              <Input
                id="contact-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Field>
            <Field id="contact-email" label="Email address">
              <Input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Field>
            <Field id="contact-subject" label="Subject (optional)">
              <Input
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </Field>
            <Field id="contact-message" label="Message">
              <Textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </Field>
            {error && (
              <p className="field-error" role="alert">
                {error}
              </p>
            )}
            {submitted && (
              <div className="state-panel" role="status" style={{ marginBottom: '1rem' }}>
                <h2>Inquiry validated</h2>
                <p>
                  This form is running in safe preview mode and does not transmit
                  messages to a mail server yet. Please email{' '}
                  <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>.
                </p>
              </div>
            )}
            <Button type="submit">Validate inquiry</Button>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
