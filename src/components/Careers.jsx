import React, { useState } from 'react';
import { 
  Briefcase, 
  Upload, 
  CheckCircle, 
  MapPin, 
  Clock, 
  ShieldAlert,
  ArrowRight,
  Check,
  Award,
  Sparkles,
  Users,
  Building,
  DollarSign
} from 'lucide-react';

export default function Careers() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: 'Senior Wealth Manager',
    experience: '3-5 Years',
    message: ''
  });
  const [resume, setResume] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedJob, setSelectedJob] = useState(0);

  const openPositions = [
    {
      title: "Senior Private Wealth Manager",
      location: "Pune (HQ Desk)",
      type: "Full-Time",
      experience: "5+ Years",
      compensation: "₹18L - ₹32L + Performance Bonus",
      desc: "Manage high-ticket HNI portfolios (AUA ₹50 Cr+), design custom asset allocation models, and build long-term multi-generational relationships.",
      requirements: ["CFP / MBA Finance / NISM X-A & X-B certified", "Demonstrated track record of HNI client acquisition", "Deep familiarity with Mutual Funds, PMS, and AIFs"]
    },
    {
      title: "Financial Planner & Equity Research Analyst",
      location: "Mumbai Desk (Nariman Point)",
      type: "Full-Time",
      experience: "2-4 Years",
      compensation: "₹12L - ₹18L p.a.",
      desc: "Construct retirement income sheets, evaluate mutual fund rolling alphas, draft tax-efficient asset rebalancing notes, and support CIO committee.",
      requirements: ["CFA Level 2+ or CFP Charterholder", "Advanced financial modeling in Excel & Python", "Excellent client communication skills"]
    },
    {
      title: "Client Service Relationship Officer",
      location: "Bhopal Operations Center",
      type: "Full-Time",
      experience: "1-3 Years",
      compensation: "₹6L - ₹9L p.a.",
      desc: "Liaise with clients for KYC submission, coordinate redemption and SIP mandate requests, and resolve client portal query tickets.",
      requirements: ["NISM VA (Mutual Fund Foundation) certification", "Detail-oriented operations acumen", "Fluency in English and Hindi"]
    },
    {
      title: "Senior Full-Stack Fintech Engineer",
      location: "Pune / Hybrid",
      type: "Full-Time",
      experience: "3-6 Years",
      compensation: "₹16L - ₹28L p.a.",
      desc: "Build next-generation client portfolio dashboards, CAS PDF ingestion pipelines, automated tax harvesting modules, and secure bank integrations.",
      requirements: ["React, Node.js, TypeScript, PostgreSQL", "Experience building secure financial dashboards", "Knowledge of SEBI/AMFI compliance protocols"]
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSizeBytes = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
      setErrorMsg('Only PDF, DOC, or DOCX resume formats are supported.');
      setResume(null);
      return;
    }

    if (file.size > maxSizeBytes) {
      setErrorMsg('Resume file size cannot exceed 5MB.');
      setResume(null);
      return;
    }

    setErrorMsg('');
    setResume(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      setErrorMsg('Please complete all required contact fields.');
      return;
    }

    if (!resume) {
      setErrorMsg('Please attach your resume (PDF/DOCX).');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        position: 'Senior Wealth Manager',
        experience: '3-5 Years',
        message: ''
      });
      setResume(null);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16 animate-fade-in-up">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0A192F] text-[#D4AF37] border border-[#D4AF37]/30 rounded-full text-xs font-bold uppercase tracking-wider">
          <Briefcase size={14} /> JOIN OUR TALENT BENCH
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#0A192F] tracking-tight">
          Shape the Future of Wealth Stewardship
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Join a meritocratic, high-trust wealth management boutique where your analytical rigor and fiduciary dedication directly empower families across India.
        </p>
      </div>

      {/* Perks Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            title: "Top-Tier Compensation",
            desc: "Competitive fixed salary plus uncapped performance bonuses tied to client portfolio success.",
            icon: DollarSign
          },
          {
            title: "CFA / CFP Sponsorship",
            desc: "100% reimbursement for professional charters, executive finance courses, and licensing exams.",
            icon: Award
          },
          {
            title: "Comprehensive Health Cover",
            desc: "₹10 Lakhs family health coverage with zero co-pay and wellness allowances.",
            icon: CheckCircle
          },
          {
            title: "Hybrid Flexibility",
            desc: "Modern office hubs in prime financial centers with flexible hybrid work schedules.",
            icon: Building
          }
        ].map((perk, idx) => {
          const Icon = perk.icon;
          return (
            <div key={idx} className="card-premium p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0A192F] text-[#D4AF37] flex items-center justify-center">
                <Icon size={20} />
              </div>
              <h4 className="font-bold text-sm text-[#0A192F]">{perk.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{perk.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Open Positions & Application Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Open Roles Listing */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-lg font-bold text-[#0A192F] pb-2 border-b border-slate-200">
            Open Mandates ({openPositions.length})
          </h3>

          <div className="space-y-4">
            {openPositions.map((job, idx) => {
              const isSelected = selectedJob === idx;
              return (
                <div 
                  key={idx}
                  onClick={() => {
                    setSelectedJob(idx);
                    setFormData(prev => ({ ...prev, position: job.title }));
                  }}
                  className={`p-6 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                    isSelected 
                      ? 'bg-white border-[#D4AF37] shadow-lg ring-2 ring-[#D4AF37]/20' 
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-base text-[#0A192F]">{job.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                        <span className="flex items-center gap-1"><MapPin size={12} className="text-[#D4AF37]" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock size={12} /> {job.type}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#10B981] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      {job.experience}
                    </span>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed">{job.desc}</p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-semibold">{job.compensation}</span>
                    <span className="text-xs font-bold text-[#0A192F] flex items-center gap-1">
                      Apply for this role <ChevronRight size={14} className="text-[#D4AF37]" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Application Form */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <h3 className="font-bold text-lg text-[#0A192F]">Direct Talent Application</h3>
            <p className="text-xs text-slate-400">Apply for a listed mandate or submit your profile for future desks.</p>
          </div>

          {isSubmitted ? (
            <div className="py-12 text-center space-y-4 animate-fade-in-up">
              <div className="w-16 h-16 bg-emerald-50 text-[#10B981] rounded-full flex items-center justify-center mx-auto border-2 border-[#10B981]">
                <Check size={32} strokeWidth={2.5} />
              </div>
              <h4 className="font-bold text-xl text-[#0A192F]">Application Submitted!</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Thank you for applying. Our talent acquisition committee reviews resumes weekly. Qualified candidates will be contacted for an initial technical screen.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-6 py-2.5 bg-[#0A192F] text-white rounded-xl text-xs font-bold"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-700 rounded-xl flex items-center gap-2">
                  <ShieldAlert size={16} className="flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Full Name *</label>
                <input 
                  type="text" 
                  name="fullName"
                  required
                  placeholder="e.g. Karthi"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="input-lux text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    placeholder="e.g. karthi@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-lux text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Phone Number *</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-lux text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Role of Interest</label>
                  <select
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                    className="input-lux text-xs"
                  >
                    {openPositions.map((job, idx) => (
                      <option key={idx} value={job.title}>{job.title}</option>
                    ))}
                    <option value="General Candidacy">General Wealth Candidacy</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Experience Bracket</label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="input-lux text-xs"
                  >
                    <option value="1-3 Years">1 - 3 Years</option>
                    <option value="3-5 Years">3 - 5 Years</option>
                    <option value="5-10 Years">5 - 10 Years</option>
                    <option value="10+ Years">10+ Years (Senior Lead)</option>
                  </select>
                </div>
              </div>

              {/* Resume File Upload Drop Area */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Attach Resume (PDF / DOCX, max 5MB) *</label>
                <div className="border-2 border-dashed border-slate-300 hover:border-[#D4AF37] rounded-2xl p-6 text-center cursor-pointer transition-colors relative bg-slate-50">
                  <input 
                    type="file" 
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="space-y-1">
                    <Upload size={24} className="text-[#D4AF37] mx-auto" />
                    {resume ? (
                      <p className="text-xs font-bold text-[#10B981]">{resume.name} ({(resume.size / 1024 / 1024).toFixed(2)} MB)</p>
                    ) : (
                      <>
                        <p className="text-xs font-semibold text-slate-700">Click to upload or drag and drop</p>
                        <p className="text-[10px] text-slate-400">PDF, DOC, or DOCX formats accepted</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Brief Introduction / LinkedIn Profile</label>
                <textarea 
                  name="message"
                  rows="2"
                  placeholder="Share details on your certifications (CFP/CFA/NISM) or past AUA managed..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="input-lux text-xs resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary-gold py-3.5 text-xs font-bold shadow-md tracking-wide"
              >
                {isSubmitting ? 'Verifying & Submitting...' : 'Submit Application'}
              </button>

            </form>
          )}

        </div>

      </div>

    </div>
  );
}
