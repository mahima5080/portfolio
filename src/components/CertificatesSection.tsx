import React, { useState } from 'react';
import { Award, CheckCircle, ShieldCheck, X, Eye } from 'lucide-react';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issuerCategory: 'Cloud & AI' | 'Big Tech' | 'Consulting & Analytics' | 'Academic & Open Source';
  year: string;
  credentialType: 'Professional Certification' | 'Technical Accreditation' | 'Corporate Simulation' | 'Advanced Workshop';
  skills: string[];
  summary: string;
  accentColor: string;
  verificationBadge: string;
}

const certificates: Certificate[] = [
  {
    id: 'cert-01',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    issuerCategory: 'Cloud & AI',
    year: '2025',
    credentialType: 'Professional Certification',
    skills: ['OCI AI Services', 'Generative AI', 'Large Language Models', 'Machine Learning Pipelines'],
    summary:
      'Official industry-recognized certification validating fundamental AI concepts, Oracle Cloud Infrastructure AI Services, machine learning lifecycles, and enterprise AI deployment on OCI.',
    accentColor: 'from-[#f80000]/20 to-[#c20c08]/40',
    verificationBadge: 'Oracle Verified Associate',
  },
  {
    id: 'cert-02',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Google Cloud',
    issuerCategory: 'Big Tech',
    year: '2024–2025',
    credentialType: 'Technical Accreditation',
    skills: ['Generative AI Studio', 'Prompt Design', 'Model Tuning', 'Vertex AI'],
    summary:
      'Mastered generative AI foundations, prompt engineering strategies, parameter-efficient fine-tuning, and multimodal generation within Google Cloud Vertex AI ecosystem.',
    accentColor: 'from-[#4285F4]/20 to-[#c20c08]/40',
    verificationBadge: 'Google Cloud Accredited',
  },
  {
    id: 'cert-03',
    title: 'Enterprise Data Science in Practice',
    issuer: 'IBM',
    issuerCategory: 'Big Tech',
    year: '2024',
    credentialType: 'Professional Certification',
    skills: ['Predictive Modeling', 'Data Governance', 'Machine Learning at Scale', 'Python'],
    summary:
      'Comprehensive enterprise data science program focusing on business analytics pipelines, exploratory data discovery, predictive modeling workflows, and deployment ethics.',
    accentColor: 'from-[#052FAD]/20 to-[#c20c08]/40',
    verificationBadge: 'IBM Credentialed',
  },
  {
    id: 'cert-04',
    title: '20 Hours Course on Artificial Intelligence & Machine Learning',
    issuer: 'Microsoft Elevate',
    issuerCategory: 'Big Tech',
    year: '2024',
    credentialType: 'Technical Accreditation',
    skills: ['Deep Learning', 'Neural Networks', 'Computer Vision', 'Model Evaluation'],
    summary:
      'Intensive 20-hour technical coursework covering machine learning mathematics, supervised/unsupervised training algorithms, neural network architectures, and practical model benchmarking.',
    accentColor: 'from-[#00A4EF]/20 to-[#c20c08]/40',
    verificationBadge: 'Microsoft Elevate Alum',
  },
  {
    id: 'cert-05',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    issuerCategory: 'Consulting & Analytics',
    year: '2024',
    credentialType: 'Corporate Simulation',
    skills: ['Forensic Analytics', 'Client Presentation', 'Data Storytelling', 'Statistical Inferences'],
    summary:
      'Simulated real-world corporate analytics challenges for enterprise clients, structuring multi-source data repositories, deriving strategic business insights, and executive data storytelling.',
    accentColor: 'from-[#86BC25]/20 to-[#c20c08]/40',
    verificationBadge: 'Deloitte Forage Certified',
  },
  {
    id: 'cert-06',
    title: 'Data Visualization with Python to Fuel AI Applications',
    issuer: 'TechSaksham (Microsoft & SAP Initiative)',
    issuerCategory: 'Big Tech',
    year: '2024',
    credentialType: 'Technical Accreditation',
    skills: ['Matplotlib', 'Seaborn', 'Feature Engineering', 'AI Data Pipelines'],
    summary:
      'Joint technical initiative by Microsoft and SAP focusing on statistical visualization, exploratory data analysis (EDA), dimensional reduction, and visual AI application integration.',
    accentColor: 'from-[#f59e0b]/20 to-[#c20c08]/40',
    verificationBadge: 'Microsoft & SAP Verified',
  },
  {
    id: 'cert-07',
    title: 'Python for Data Science',
    issuer: 'Saylor Academy',
    issuerCategory: 'Academic & Open Source',
    year: '2024',
    credentialType: 'Professional Certification',
    skills: ['NumPy', 'Pandas', 'Statistical Modeling', 'Algorithmic Optimization'],
    summary:
      'Academic accreditation covering core computer science principles applied to data science: vectorized operations, matrix math, data cleansing, and algorithmic efficiency in Python.',
    accentColor: 'from-[#10b981]/20 to-[#c20c08]/40',
    verificationBadge: 'Saylor Academy Certified',
  },
  {
    id: 'cert-08',
    title: 'Workshop on Basic Programming Using Python',
    issuer: 'FOSSEE (IIT Bombay)',
    issuerCategory: 'Academic & Open Source',
    year: '2023',
    credentialType: 'Advanced Workshop',
    skills: ['Python Syntax', 'Control Structures', 'Modular Engineering', 'FOSSEE Standards'],
    summary:
      'Rigorous national-level programming workshop conducted by the FOSSEE initiative at IIT Bombay, reinforcing software engineering fundamentals and algorithmic problem-solving.',
    accentColor: 'from-[#a855f7]/20 to-[#c20c08]/40',
    verificationBadge: 'IIT Bombay FOSSEE Verified',
  },
];

export const CertificatesSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Cloud & AI', 'Big Tech', 'Consulting & Analytics', 'Academic & Open Source'];

  const filteredCerts =
    activeFilter === 'All'
      ? certificates
      : certificates.filter((c) => c.issuerCategory === activeFilter);

  return (
    <section id="certificates" className="relative py-28 px-6 md:px-12 bg-[#ab0a07] text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/20 pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-mono tracking-widest uppercase text-white/90 mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>Verified Accreditations</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-normal text-editorial text-white">
              Certifications & Honors
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider transition-all duration-200 ${
                  activeFilter === cat
                    ? 'bg-white text-[#c20c08] font-bold shadow-md'
                    : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="cursor-pointer group relative rounded-2xl bg-black/30 border border-white/15 p-6 flex flex-col justify-between hover:border-white/40 hover:-translate-y-1 transition-all duration-300 shadow-xl overflow-hidden"
            >
              {/* Card Ambient Glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cert.accentColor} opacity-30 group-hover:opacity-60 transition-opacity duration-300`}
              />

              {/* Card Top: Issuer & Year */}
              <div className="relative z-10 flex items-start justify-between">
                <span className="px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-mono font-semibold text-white tracking-wider">
                  {cert.issuer}
                </span>
                <span className="font-mono text-xs text-white/60">{cert.year}</span>
              </div>

              {/* Card Center: Title & Credential Type */}
              <div className="relative z-10 py-5 space-y-2">
                <div className="text-[10px] uppercase tracking-wider font-mono text-amber-200/90">
                  {cert.credentialType}
                </div>
                <h3 className="text-lg font-serif text-white group-hover:text-amber-100 transition-colors leading-snug">
                  {cert.title}
                </h3>
              </div>

              {/* Card Bottom: Skills & View Button */}
              <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between">
                <div className="flex items-center space-x-1 text-emerald-300 text-[11px] font-mono">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </div>

                <div className="flex items-center space-x-1 text-xs font-mono text-white/70 group-hover:text-white transition-colors">
                  <span>Inspect</span>
                  <Eye className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Inspection Modal */}
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
            <div className="relative max-w-2xl w-full rounded-2xl bg-[#140202] border border-white/25 p-8 md:p-10 text-white shadow-2xl space-y-6">
              {/* Modal Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono text-amber-200">
                  <Award className="w-4 h-4 text-amber-300" />
                  <span>{selectedCert.verificationBadge}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-serif text-white leading-tight">
                  {selectedCert.title}
                </h3>
                <div className="text-xs font-mono text-white/60">
                  Issued by <strong className="text-white">{selectedCert.issuer}</strong> • {selectedCert.year}
                </div>
              </div>

              {/* Modal Description */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs md:text-sm text-white/80 font-light leading-relaxed">
                {selectedCert.summary}
              </div>

              {/* Verified Competencies */}
              <div className="space-y-2">
                <div className="text-xs uppercase font-mono tracking-wider text-white/70">
                  Validated Competencies & Technologies:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-mono text-white/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs font-mono text-white/60">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Official Resume Accredited</span>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-5 py-2 rounded-full bg-white text-[#c20c08] font-bold uppercase tracking-wider text-xs hover:bg-white/90 transition-all"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
