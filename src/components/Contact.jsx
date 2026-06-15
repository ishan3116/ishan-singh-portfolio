import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import ScrollReveal from './ScrollReveal';
import { socialLinks, contactInfo } from '../data/socialLinks';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'someone'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const info = [
    { icon: FiMail, label: 'Email Me', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: FiMapPin, label: 'Location', value: contactInfo.location, href: null },
  ];

  return (
    <section id="contact" className="relative scroll-mt-20">
      <div className="section-container">
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          {/* Left: form */}
          <ScrollReveal direction="right">
            <h2 className="section-title">Let&apos;s work together!</h2>
            <p className="mt-3 max-w-md text-fg-soft">
              I&apos;m open to SDE roles, research collaborations, and interesting problems. Send a
              message and I&apos;ll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-fg-soft">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-line bg-card px-4 py-3.5 text-fg placeholder:text-fg-muted transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-fg-soft">
                  Your Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-line bg-card px-4 py-3.5 text-fg placeholder:text-fg-muted transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-fg-soft">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or project…"
                  className="w-full resize-none rounded-xl border border-line bg-card px-4 py-3.5 text-fg placeholder:text-fg-muted transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <motion.button type="submit" whileTap={{ scale: 0.97 }} className="btn-primary w-full">
                {sent ? (
                  <>
                    Opening your mail app <FiCheckCircle />
                  </>
                ) : (
                  <>
                    Send Message <FiSend />
                  </>
                )}
              </motion.button>
            </form>
          </ScrollReveal>

          {/* Right: info card */}
          <ScrollReveal direction="left">
            <div className="card p-8">
              {info.map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="flex items-start gap-5 border-b border-line py-5 first:pt-0 last:border-none last:pb-0"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-fg">{label}</h4>
                    {href ? (
                      <a href={href} className="text-sm text-fg-soft transition-colors hover:text-accent">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-fg-soft">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="mt-6 flex gap-3">
                {socialLinks.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={name}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-line text-fg-soft transition-all hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
