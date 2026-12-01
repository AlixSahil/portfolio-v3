import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import {
  LuCopy,
  LuCheck,
  LuArrowUpRight,
  LuPhone,
  LuMapPin,
  LuSend,
  LuDownload,
  LuLoaderCircle,
  LuMail
} from 'react-icons/lu';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { profile } from '../../data/portfolio.js';
import { Reveal, RevealItem, EASE } from '../ui/Reveal.jsx';
import MagneticLink from '../ui/MagneticLink.jsx';

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts / older browsers.
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(area);
  if (!ok) throw new Error('copy failed');
}

function encodeForm(data) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
}

function buildMailto({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'a visitor'}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

function CopyEmail() {
  const [state, setState] = useState('idle'); // idle | copied | error
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    try {
      await copyText(profile.email);
      setState('copied');
    } catch {
      setState('error');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2200);
  };

  return (
    <div className="email-block">
      <a className="email-big" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <button type="button" className={`copy-btn is-${state}`} onClick={onCopy} aria-label="Copy email address">
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={state}
            className="copy-btn-inner"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {state === 'copied' ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
            {state === 'copied' ? 'Copied' : state === 'error' ? 'Copy failed' : 'Copy'}
          </m.span>
        </AnimatePresence>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'copied' ? 'Email address copied to clipboard' : state === 'error' ? 'Could not copy. Please copy the address manually.' : ''}
      </span>
    </div>
  );
}

function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', message: '', botField: '' });
  const [phase, setPhase] = useState('idle'); // idle | sending | sent | fallback | error
  const [notice, setNotice] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const resetBtnRef = useRef(null);

  const updateField = key => event => {
    const value = event.target.value;
    setFields(prev => ({ ...prev, [key]: value }));
    if (phase === 'error' || phase === 'fallback') {
      setPhase('idle');
      setNotice('');
    }
  };

  const onSubmit = async event => {
    event.preventDefault();
    if (phase === 'sending') return;

    const name = fields.name.trim();
    const email = fields.email.trim();
    const message = fields.message.trim();

    if (!name || !email || message.length < 5) {
      setPhase('error');
      setNotice('Please fill in your name, a valid email, and a brief message.');
      return;
    }

    // Honeypot triggered — silently pretend it succeeded.
    if (fields.botField) {
      setSubmittedInfo({ name, email });
      setPhase('sent');
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    const isLocalHost = typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

    if (!endpoint && isLocalHost) {
      setPhase('fallback');
      setNotice('Form delivery activates automatically on Netlify. On local preview, send via your email app or copy your message below.');
      return;
    }

    setPhase('sending');
    setNotice('');

    try {
      let response;
      if (endpoint) {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio inquiry from ${name}`
          })
        });
      } else {
        response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encodeForm({
            'form-name': 'contact',
            'bot-field': fields.botField,
            name,
            email,
            message
          })
        });
      }

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      setSubmittedInfo({ name, email });
      setFields({ name: '', email: '', message: '', botField: '' });
      setPhase('sent');
    } catch {
      setPhase('fallback');
      setNotice('Could not reach the form service right now. You can open this draft in your email app or copy it instead.');
    }
  };

  useEffect(() => {
    if (phase === 'sent') {
      resetBtnRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  const onCopyDraft = async () => {
    try {
      await copyText(`To: ${profile.email}\nFrom: ${fields.name} (${fields.email})\n\n${fields.message}`);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="card contact-form">
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'sent' ? (
          <m.div
            key="sent"
            className="form-success"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <span className="form-success-icon" aria-hidden="true">
              <LuCheck />
            </span>
            <p className="form-kicker">Message delivered</p>
            <h3>Thanks, {submittedInfo?.name || 'there'}.</h3>
            <p className="form-success-copy">
              Your note is in my inbox. I&apos;ll reply to <span>{submittedInfo?.email}</span> within a day.
            </p>
            <button
              ref={resetBtnRef}
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setPhase('idle');
                setSubmittedInfo(null);
              }}
            >
              Send another note
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            className="form-fields"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="sr-only">
              <label>
                Leave this field empty:
                <input name="bot-field" value={fields.botField} onChange={updateField('botField')} tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <p className="form-kicker">Or send a quick note</p>
            <div className="field-row">
              <label className="field">
                <span>Name</span>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  maxLength={120}
                  value={fields.name}
                  onChange={updateField('name')}
                  disabled={phase === 'sending'}
                />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  maxLength={200}
                  value={fields.email}
                  onChange={updateField('email')}
                  disabled={phase === 'sending'}
                />
              </label>
            </div>
            <label className="field">
              <span>Message</span>
              <textarea
                name="message"
                rows="4"
                placeholder="Tell me about the role or project…"
                required
                minLength={5}
                maxLength={4000}
                value={fields.message}
                onChange={updateField('message')}
                disabled={phase === 'sending'}
              />
            </label>

            <button className="btn btn-primary btn-block" type="submit" disabled={phase === 'sending'}>
              {phase === 'sending' ? (
                <>
                  <LuLoaderCircle className="form-spinner" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <LuSend aria-hidden="true" />
                </>
              )}
            </button>

            {(phase === 'error' || phase === 'fallback') && notice && (
              <div className={`form-alert is-${phase}`} role="status" aria-live="polite">
                <p>{notice}</p>
                {phase === 'fallback' && (
                  <div className="form-alert-actions">
                    <a className="btn btn-secondary btn-sm" href={buildMailto(fields)}>
                      <LuMail aria-hidden="true" />
                      Open in email app
                    </a>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={onCopyDraft}>
                      {copiedDraft ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
                      {copiedDraft ? 'Draft copied' : 'Copy message'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container">
        <Reveal stagger className="contact-head">
          <RevealItem as="p" className="eyebrow">
            <span className="eyebrow-index">06</span>
            <span className="eyebrow-rule" aria-hidden="true" />
            Contact
          </RevealItem>
          <RevealItem as="h2" blur id="contact-title" className="contact-title">
            Have a role or a project in mind? <em>Let&apos;s build it.</em>
          </RevealItem>
          <RevealItem as="p" className="contact-intro">
            Open to full-time roles, freelance projects and good conversations. Reach out on any channel. I usually reply within a day.
          </RevealItem>
        </Reveal>

        <div className="contact-grid">
          <Reveal stagger className="contact-main">
            <RevealItem>
              <CopyEmail />
            </RevealItem>
            <RevealItem className="contact-ctas">
              <MagneticLink className="btn-primary btn-lg" href={`mailto:${profile.email}`}>
                Start a conversation
                <LuArrowUpRight aria-hidden="true" />
              </MagneticLink>
              <a className="btn btn-ghost btn-lg" href={profile.resume} download>
                <LuDownload aria-hidden="true" />
                Download résumé
              </a>
            </RevealItem>
            <RevealItem as="ul" className="contact-channels">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <FaLinkedinIn aria-hidden="true" />
                  <span>
                    LinkedIn<small>/in/{profile.linkedinHandle}</small>
                  </span>
                  <LuArrowUpRight className="channel-arrow" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" />
                  <span>
                    GitHub<small>@{profile.githubHandle}</small>
                  </span>
                  <LuArrowUpRight className="channel-arrow" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.phoneHref}>
                  <LuPhone aria-hidden="true" />
                  <span>
                    Phone<small>{profile.phone}</small>
                  </span>
                  <LuArrowUpRight className="channel-arrow" aria-hidden="true" />
                </a>
              </li>
              <li>
                <span className="channel-static">
                  <LuMapPin aria-hidden="true" />
                  <span>
                    Location<small>{profile.location}</small>
                  </span>
                </span>
              </li>
            </RevealItem>
          </Reveal>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
