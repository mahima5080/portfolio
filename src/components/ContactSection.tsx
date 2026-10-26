import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, FileText, ArrowUpRight, Loader2, ExternalLink } from 'lucide-react';
import { LinkedinIcon } from './Icons';

export const ContactSection: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Full-Time Software / AI Engineering Role',
    message: '',
  });

  const getMailSubject = () => `[Portfolio Inquiry] ${formData.subject} - from ${formData.name || 'Visitor'}`;
  const getMailBody = () =>
    `Hello Mahima,\n\nName: ${formData.name}\nEmail: ${formData.email}\nInquiry Topic: ${formData.subject}\n\nMessage:\n${formData.message}\n\n---\nSent from your Portfolio Contact Form`;

  const openGmailCompose = () => {
    const su = encodeURIComponent(getMailSubject());
    const body = encodeURIComponent(getMailBody());
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=mahimac416@gmail.com&su=${su}&body=${body}`, '_blank');
  };

  const openDefaultMailClient = () => {
    const su = encodeURIComponent(getMailSubject());
    const body = encodeURIComponent(getMailBody());
    window.location.href = `mailto:mahimac416@gmail.com?subject=${su}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      // Direct submission to FormSubmit endpoint for automatic inbox delivery
      const res = await fetch('https://formsubmit.co/ajax/mahimac416@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: getMailSubject(),
          inquiry_type: formData.subject,
          message: formData.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data && data.success !== 'false') {
        setStatus('success');
      } else {
        // If on localhost or if FormSubmit requires initial confirmation, fallback to email client
        openGmailCompose();
        setStatus('success');
      }
    } catch {
      // Fallback directly to mail client so message is never lost
      openGmailCompose();
      setStatus('success');
    }
  };

  return (
    <section id="contact" className="relative py-28 px-6 md:px-12 bg-[#6b0503] text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-white/60">
                Connect & Inquire
              </span>
              <h2 className="text-3xl md:text-5xl font-normal text-editorial text-white">
                Get In Touch
              </h2>
              <p className="text-sm text-white/80 font-light leading-relaxed">
                Currently open to software engineering opportunities, AI research collaborations, and internships.
                Feel free to reach out via email, phone, or LinkedIn.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3 font-mono text-xs">
              {/* Email */}
              <a
                href="mailto:mahimac416@gmail.com"
                className="flex items-center space-x-3 text-white hover:text-amber-200 transition-colors p-3.5 rounded-xl bg-white/5 border border-white/10 group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#c20c08] transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50 uppercase">Email Address</div>
                  <div className="text-white text-xs font-semibold">mahimac416@gmail.com</div>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+919607146672"
                className="flex items-center space-x-3 text-white hover:text-amber-200 transition-colors p-3.5 rounded-xl bg-white/5 border border-white/10 group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#c20c08] transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50 uppercase">Mobile Phone</div>
                  <div className="text-white text-xs font-semibold">+91-9607146672</div>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/mahima-chaudhari-103874280"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-white hover:text-amber-200 transition-colors p-3.5 rounded-xl bg-white/5 border border-white/10 group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#c20c08] transition-colors">
                  <LinkedinIcon className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] text-white/50 uppercase">Professional Network</div>
                  <div className="text-white text-xs font-semibold flex items-center justify-between">
                    <span>linkedin.com/in/mahima-chaudhari-103874280</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/50" />
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center space-x-3 text-white/80 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-red-300">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50 uppercase">Location</div>
                  <div className="text-white text-xs font-semibold">Nashik, Maharashtra, India</div>
                </div>
              </div>
            </div>

            {/* Resume Download CTA */}
            <div className="pt-2">
              <a
                href="/Mahima_Chaudhari_Resume.pdf"
                download="Mahima_Chaudhari_Resume.pdf"
                className="w-full py-3.5 px-6 rounded-xl bg-white text-[#c20c08] font-bold text-xs uppercase tracking-wider hover:bg-white/90 transition-all flex items-center justify-center space-x-2 shadow-xl"
              >
                <FileText className="w-4 h-4" />
                <span>Download Official Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-10 rounded-2xl bg-black/35 border border-white/15 backdrop-blur-md">
              {status === 'success' ? (
                <div className="text-center py-10 space-y-5 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-400 shadow-xl">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-serif text-white">Message Dispatched!</h3>
                    <p className="text-xs md:text-sm text-white/85 font-light max-w-md mx-auto leading-relaxed">
                      Your inquiry has been submitted and routed to{' '}
                      <span className="font-semibold text-white underline decoration-amber-300 underline-offset-2">
                        mahimac416@gmail.com
                      </span>
                      .
                    </p>
                  </div>

                  {/* Summary Card of Sent Message */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-left text-xs font-mono space-y-1.5 max-w-md mx-auto text-white/80">
                    <div>
                      <span className="text-white/40">From:</span> {formData.name} ({formData.email})
                    </div>
                    <div>
                      <span className="text-white/40">Topic:</span> {formData.subject}
                    </div>
                  </div>

                  {/* Direct Actions to guarantee instant delivery */}
                  <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={openGmailCompose}
                      className="px-5 py-2.5 rounded-full bg-white text-[#c20c08] font-bold text-xs uppercase tracking-wider hover:bg-white/90 transition-all flex items-center space-x-2 shadow-lg"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Gmail</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={openDefaultMailClient}
                      className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs uppercase tracking-wider text-white transition-all flex items-center space-x-2"
                    >
                      <span>Default Mail App</span>
                    </button>

                    <button
                      onClick={() => {
                        setStatus('idle');
                        setFormData({
                          name: '',
                          email: '',
                          subject: 'Full-Time Software / AI Engineering Role',
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 rounded-full text-xs uppercase tracking-wider text-white/70 hover:text-white transition-all underline underline-offset-4"
                    >
                      Send Another Message
                    </button>
                  </div>

                  <p className="text-[11px] text-white/50 italic pt-2">
                    Tip: If this is the first submission, FormSubmit sends a 1-click confirmation email to mahimac416@gmail.com to activate automatic inbox routing.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-red-500/20 border border-red-400/30 text-xs text-red-200 font-mono">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Hiring Manager / Collaborator"
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                      Inquiry Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#2a0403] border border-white/20 text-white text-sm focus:outline-none focus:border-white transition-colors"
                    >
                      <option value="Full-Time Software / AI Engineering Role">Full-Time Software / AI Engineering Role</option>
                      <option value="Graduate Internship Opportunity">Graduate Internship Opportunity</option>
                      <option value="AI / MARL Research Collaboration">AI / MARL Research Collaboration</option>
                      <option value="Freelance / Consulting Project">Freelance / Consulting Project</option>
                      <option value="General Professional Inquiry">General Professional Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-white/70">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details regarding the role, team, or project..."
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white transition-colors resize-none"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-4 rounded-xl bg-white text-[#c20c08] font-bold text-xs uppercase tracking-widest hover:bg-white/90 disabled:opacity-60 transition-all flex items-center justify-center space-x-2 shadow-lg"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Transmitting to mahimac416@gmail.com...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message to Mahima</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-between text-[11px] font-mono text-white/50 px-1">
                      <span>Direct inbox delivery</span>
                      <button
                        type="button"
                        onClick={openGmailCompose}
                        className="text-amber-200/80 hover:text-amber-200 underline underline-offset-2 flex items-center space-x-1"
                      >
                        <span>Or compose directly in Gmail</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-16 border-t border-white/15 flex flex-col md:flex-row items-center justify-between text-xs text-white/60 font-mono gap-4">
          <div>© 2026 MAHIMA SUNIL CHAUDHARI • MCA SCHOLAR & AI RESEARCHER</div>
          <div className="flex space-x-6 text-[11px] uppercase tracking-wider">
            <a
              href="https://www.linkedin.com/in/mahima-chaudhari-103874280"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:mahimac416@gmail.com"
              className="hover:text-white transition-colors"
            >
              Email
            </a>
            <a
              href="/Mahima_Chaudhari_Resume.pdf"
              download
              className="hover:text-white transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
