import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, FileText, ArrowUpRight } from 'lucide-react';
import { LinkedinIcon } from './Icons';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Opportunity / Project Collaboration',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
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
              {formSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-serif text-white">Message Transmitted</h3>
                  <p className="text-xs md:text-sm text-white/75 font-light max-w-md mx-auto">
                    Thank you for reaching out. Mahima will respond to your inquiry promptly.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs uppercase tracking-wider text-white"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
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
                      <option value="Full-Time Engineering Role">Full-Time Software / AI Engineering Role</option>
                      <option value="Graduate Internship Opportunity">Graduate Internship Opportunity</option>
                      <option value="Research Collaboration">AI / MARL Research Collaboration</option>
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

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-white text-[#c20c08] font-bold text-xs uppercase tracking-widest hover:bg-white/90 transition-all flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <span>Send Message to Mahima</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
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
