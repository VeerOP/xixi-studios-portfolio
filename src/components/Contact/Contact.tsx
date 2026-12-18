import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { STUDIO_CONTACT } from '../../data/studio';
import { useStudio } from '../../hooks/useStudio';
import styles from './Contact.module.css';

const SERVICE_OPTIONS = [
  'Reels & Short Films',
  'Creative Direction',
  'Product & Lifestyle Photography',
  'Social Content & Carousels',
  'Monthly Production',
];

export const Contact: React.FC = () => {
  const { inquiryPreselectedService, inquiryProjectNote } = useStudio();
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Reels & Short Films']);
  const [notes, setNotes] = useState('');
  const [timeline, setTimeline] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (inquiryPreselectedService && !selectedServices.includes(inquiryPreselectedService)) {
      setSelectedServices((prev) => [...prev, inquiryPreselectedService]);
    }
  }, [inquiryPreselectedService, selectedServices]);

  useEffect(() => {
    if (inquiryProjectNote) setNotes(inquiryProjectNote);
  }, [inquiryProjectNote]);

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  const servicesText = selectedServices.length ? selectedServices.join(', ') : 'creative content';
  const brandText = brand.trim() || 'our brand';
  const composedBrief = [
    `Hey XIXI Studios! I'm ${name.trim() || '[Your Name]'} from ${brandText}.`,
    `We're looking for ${servicesText}.`,
    notes.trim() ? `Project details: ${notes.trim()}` : '',
    timeline.trim() ? `Timeline: ${timeline.trim()}` : '',
    replyTo.trim() ? `Reach me at: ${replyTo.trim()}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const mailtoHref = `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${brandText}`
  )}&body=${encodeURIComponent(composedBrief)}`;

  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(composedBrief)}`;

  const copyText = (text: string, setFlag: (v: boolean) => void) => {
    navigator.clipboard?.writeText(text).then(() => {
      setFlag(true);
      window.setTimeout(() => setFlag(false), 2200);
    });
  };

  return (
    <section id="contact" className={styles.section} aria-label="Contact XIXI Studios">
      <div className="container">
        <div className={styles.grid}>
          <div>
            <span className="t-meta" style={{ color: 'var(--accent)', display: 'block', marginBottom: '0.75rem' }}>
              Start a Project
            </span>
            <h2 className={`${styles.headline} t-display-lg`}>
              Let’s make
              <br />
              <span className="t-serif-italic">something.</span>
            </h2>
            <p className={`${styles.sub} t-body`}>
              Tell us what you’re building. We reply directly with shoot concepts, timelines and
              production scope.
            </p>

            <div className={styles.directBlock}>
              <span className="t-meta" style={{ color: 'var(--ink-muted)' }}>
                Direct Email · {STUDIO_CONTACT.location}
              </span>
              <div className={styles.emailRow}>
                <a href={`mailto:${STUDIO_CONTACT.email}`} className={styles.emailLink}>
                  {STUDIO_CONTACT.email}
                </a>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={() => copyText(STUDIO_CONTACT.email, setCopiedEmail)}
                >
                  {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>

          <form
            className={styles.form}
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = mailtoHref;
            }}
          >
            <div>
              <span className={styles.label}>What are you looking for?</span>
              <div className={styles.chips}>
                {SERVICE_OPTIONS.map((srv) => {
                  const active = selectedServices.includes(srv);
                  return (
                    <button
                      key={srv}
                      type="button"
                      className={`${styles.chip} ${active ? styles.chipActive : ''}`}
                      onClick={() => toggleService(srv)}
                      aria-pressed={active}
                    >
                      {srv}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.row2}>
              <div>
                <label htmlFor="inq-name" className={styles.label}>Name</label>
                <input
                  id="inq-name"
                  className={styles.input}
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="inq-brand" className={styles.label}>Brand / Business</label>
                <input
                  id="inq-brand"
                  className={styles.input}
                  type="text"
                  placeholder="Café, fashion label, studio..."
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.row2}>
              <div>
                <label htmlFor="inq-reply" className={styles.label}>Email or WhatsApp</label>
                <input
                  id="inq-reply"
                  className={styles.input}
                  type="text"
                  placeholder="Where we can reach you"
                  value={replyTo}
                  onChange={(e) => setReplyTo(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="inq-timeline" className={styles.label}>Timeline (Optional)</label>
                <input
                  id="inq-timeline"
                  className={styles.input}
                  type="text"
                  placeholder="e.g. Next 2 weeks, launch in Jan"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label htmlFor="inq-notes" className={styles.label}>Short Project Description</label>
              <textarea
                id="inq-notes"
                className={styles.textarea}
                placeholder="Tell us about the shoot, products or reels you have in mind..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className={styles.previewBox} aria-live="polite">
              <span className="t-meta" style={{ display: 'block', marginBottom: '0.35rem', color: 'var(--accent)' }}>
                Ready-to-Send Message Preview
              </span>
              {composedBrief}
            </div>

            <div className={styles.actions}>
              <a href={mailtoHref} className={styles.primaryBtn}>
                <Mail size={15} aria-hidden="true" />
                <span>Send via Email</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={whatsappShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Open in WhatsApp</span>
              </a>

              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => copyText(composedBrief, setCopiedBrief)}
              >
                {copiedBrief ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedBrief ? 'Brief Copied' : 'Copy Brief'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
