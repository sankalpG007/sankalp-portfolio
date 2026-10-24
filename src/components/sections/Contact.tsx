// src/components/sections/Contact.tsx
import { useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiGithub, FiLinkedin, FiMapPin, FiCheck, FiAlertCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import { personal } from '../../data/portfolio';

// Replace these with your actual EmailJS credentials
const EMAILJS_SERVICE_ID = 'service_ta040al';
const EMAILJS_TEMPLATE_ID = 'template_3r7ny5o';
const EMAILJS_PUBLIC_KEY = '_YY9QbKT3P4x_2uk7';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (status === 'loading') return;

  setStatus('loading');

  try {
    const templateParams = {
      name: form.name.trim(),
      from_name: form.name.trim(),
      email: form.email.trim(),
      from_email: form.email.trim(),
      reply_to: form.email.trim(),
      subject: form.subject.trim(),
      title: form.subject.trim(),
      message: form.message.trim(),
      time: new Date().toLocaleString(),
      to_name: 'Sankalp Singh',
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );

    console.log('EmailJS success:', response.status, response.text);

    setStatus('success');
    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

  } catch (error: unknown) {
    console.error('EmailJS sending failed:', error);

    if (typeof error === 'object' && error !== null) {
      const emailError = error as {
        status?: number;
        text?: string;
      };

      console.error('EmailJS status:', emailError.status);
      console.error('EmailJS message:', emailError.text);
    }

    setStatus('error');
  }

  setTimeout(() => {
    setStatus('idle');
  }, 5000);
};

  const inputClass = `w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent text-white placeholder-white/25 
    font-body text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all`;

  return (
    <section id="contact" className="py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">// get in touch</p>
          <h2 className="section-heading text-white mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-white/40 text-lg mb-16 max-w-xl">
            Open to AI/ML engineering, Python development, data automation, freelance projects, and technical collaborations. Let’s build something useful.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-5 mb-12">
              {[
                { icon: FiMail, label: 'Email', value: personal.email, href: `mailto:${personal.email}`, color: '#6C63FF' },
                { icon: FiMapPin, label: 'Location', value: personal.location, href: null, color: '#00D4FF' },
              ].map(({ icon: Icon, label, value, href, color }) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                  >
                    <Icon style={{ color }} size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 font-mono uppercase tracking-widest">{label}</p>
                    {href ? (
                      <a href={href} className="text-white/80 hover:text-white transition-colors text-sm">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white/80 text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3 glass rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-accent/40 transition-all text-sm font-medium"
              >
                <FiGithub size={16} /> GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3 glass rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-accent/40 transition-all text-sm font-medium"
              >
                <FiLinkedin size={16} /> LinkedIn
              </a>
            </div>

            {/* Availability */}
            <div className="mt-10 glass rounded-2xl p-6" style={{ border: '1px solid rgba(16,185,129,0.2)' }}>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-green animate-pulse" />
                <span className="font-display font-semibold text-white">Available for Opportunities</span>
              </div>
              <p className="text-white/50 text-sm">
                Currently open to full-time AI/ML or Data Analyst roles, internships, and exciting project collaborations.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-widest">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-widest">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-widest">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-widest">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                  rows={5}
                  required
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4"
              >
                {status === 'loading' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : status === 'success' ? (
                  <><FiCheck size={16} /> Message Sent!</>
                ) : (
                  <><FiSend size={16} /> Send Message</>
                )}
              </button>

              {status === 'error' && (
                <p className="flex items-center gap-2 text-red-400 text-sm">
                  <FiAlertCircle size={14} /> Something went wrong. Email me directly at {personal.email}
                </p>
              )}

              <p className="text-center text-xs text-white/25 font-mono">
                Or email directly: {personal.email}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
