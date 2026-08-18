import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  MapPin, 
  Download, 
  BookOpen, 
  FileText, 
  Search, 
  ChevronRight, 
  ChevronDown,
  Video, 
  Award, 
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Lock,
  Compass,
  ArrowRight
} from 'lucide-react';

export function About({ setPage }) {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-20 animate-fade-in-up">
      
      {/* 1. OVERVIEW HERO */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0A192F] text-[#D4AF37] border border-[#D4AF37]/30 rounded-full text-xs font-bold uppercase tracking-wider">
            <Award size={14} /> OUR PEDIGREE & VISION
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#0A192F] leading-tight">
            Independent Fiduciary Wealth Advisory Since 2011
          </h1>
          <div className="w-16 h-1 bg-[#D4AF37] rounded-full"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Crest Point Finance was founded with a clear, unwavering mission: <strong>to deliver unbiased, mathematically sound asset allocation models to families and institutions</strong>. In an industry where transactional brokers push financial products based on high commission payouts, we operate strictly as a client-centric fiduciary advisor.
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Headquartered in Pune with private wealth desks in Mumbai, New Delhi, and Bhopal, we oversee assets under advisory (AUA) in excess of <strong>₹1,500 Crores</strong> across <strong>2,500+ family folios and corporate treasuries</strong>.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
            <div>
              <p className="text-2xl font-black text-[#0A192F]">₹1,500Cr+</p>
              <p className="text-xs text-slate-500 font-medium">Assets Advised</p>
            </div>
            <div>
              <p className="text-2xl font-black text-[#D4AF37]">15+ Yrs</p>
              <p className="text-xs text-slate-500 font-medium">Market Track Record</p>
            </div>
            <div>
              <p className="text-2xl font-black text-[#10B981]">99.4%</p>
              <p className="text-xs text-slate-500 font-medium">Client Retention</p>
            </div>
          </div>
        </div>

        {/* Core Values Card */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#0A192F] to-[#162C4E] text-white p-8 rounded-3xl border border-[#D4AF37]/30 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none"></div>
          <h3 className="text-xl font-bold text-[#D4AF37] flex items-center gap-2">
            <ShieldCheck size={22} /> Our 4 Fiduciary Commitments
          </h3>
          
          <div className="space-y-4 text-xs">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Zero Product Commission Pressure</h4>
                <p className="text-slate-300 mt-0.5 leading-normal">Our compensation is tied to your capital preservation and portfolio outperformance, never sales quotas.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Decade-Long Family Relationships</h4>
                <p className="text-slate-300 mt-0.5 leading-normal">We advise multiple generations of family dynasties with tailored succession structures.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Institutional Research Rigor</h4>
                <p className="text-slate-300 mt-0.5 leading-normal">Fund managers are selected based on proprietary Rolling Alpha, Downside Capture, and Sortino ratios.</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                4
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Bank-Grade Data Privacy & Custody</h4>
                <p className="text-slate-300 mt-0.5 leading-normal">Your assets reside safely with SEBI regulated depositories (CDSL/NSDL) and AMCs directly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 15-YEAR MILESTONE TIMELINE */}
      <section className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-md space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">OUR EVOLUTION</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#0A192F]">A Decade & Half of Stewardship</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {[
            {
              year: "2011",
              title: "Foundation in Pune",
              desc: "Founded as an independent mutual fund advisory desk servicing 50 initial corporate families."
            },
            {
              year: "2016",
              title: "Crossed ₹500 Cr AUA",
              desc: "Expanded offices to Mumbai Nariman Point and launched dedicated HNI retirement planners."
            },
            {
              year: "2021",
              title: "PMS & AIF Desk Launch",
              desc: "Secured institutional mandates for Category II/III Alternative Investment Funds and family offices."
            },
            {
              year: "2026",
              title: "₹1,500+ Cr AUA & Portal",
              desc: "Serving 2,500+ families across India with unified digital wealth reporting and 4 city desks."
            }
          ].map((mile, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative">
              <span className="text-2xl font-black text-[#D4AF37] font-mono block">{mile.year}</span>
              <h4 className="font-bold text-sm text-[#0A192F]">{mile.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{mile.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SENIOR ADVISORY LEADERSHIP TEAM */}
      <section className="bg-slate-50 p-8 sm:p-12 rounded-3xl border border-slate-200 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">INVESTMENT COMMITTEE</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#0A192F]">Certified Wealth Managers</h2>
          <p className="text-slate-500 text-xs sm:text-sm">Led by experienced chartered wealth planners, CFA charterholders, and private banking veterans.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            {
              name: "Anil J. Joshi",
              role: "Founder & Chief Wealth Planner",
              creds: "CFP, 20+ Yrs Private Banking Experience",
              bio: "Ex-Standard Chartered Wealth Management Lead. Specializes in multi-asset asset allocation and family office structures.",
              avatar: "AJ"
            },
            {
              name: "Sanjay Deshmukh",
              role: "Head of Equity Research & PMS Desk",
              creds: "CFA Charterholder, ex-Mutual Fund Research",
              bio: "15+ years evaluating Indian equity fund managers, forensic accounting, and macroeconomic rebalancing triggers.",
              avatar: "SD"
            },
            {
              name: "Meera Nair",
              role: "Director - Client Relations & KYC Ops",
              creds: "MBA Finance, 12+ Yrs Wealth Operations",
              bio: "Oversees client reporting, automated CAS audit reconciliations, and smooth onboarding workflows.",
              avatar: "MN"
            }
          ].map((member, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-4 hover:shadow-lg transition-all card-premium">
              <div className="w-16 h-16 bg-[#0A192F] text-[#D4AF37] font-bold rounded-full mx-auto flex items-center justify-center text-xl border-2 border-[#D4AF37] shadow-md">
                {member.avatar}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-base text-[#0A192F]">{member.name}</h4>
                <p className="text-xs text-[#D4AF37] font-bold">{member.role}</p>
                <p className="text-[10px] text-slate-400 font-semibold">{member.creds}</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust CTA */}
      <section className="bg-[#0A192F] text-white p-8 sm:p-12 rounded-3xl text-center max-w-3xl mx-auto space-y-6 shadow-2xl border border-[#D4AF37]/30">
        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">Ready to partner with an independent fiduciary?</h3>
        <p className="text-slate-300 text-xs sm:text-sm max-w-lg mx-auto">Let our investment committee prepare a complimentary risk-adjusted portfolio audit for your family.</p>
        <button 
          onClick={() => setPage('contact')} 
          className="btn-primary-gold px-8 py-3.5 text-xs font-bold shadow-lg mx-auto"
        >
          Schedule Advisory Session
        </button>
      </section>

    </div>
  );
}

export function Knowledge() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedFaq, setExpandedFaq] = useState(0);

  const categories = [
    { id: 'all', name: 'All Insights' },
    { id: 'tax', name: 'Tax Savers & Harvesting' },
    { id: 'retirement', name: 'Retirement & SWP' },
    { id: 'alts', name: 'AIFs & Bespoke PMS' },
    { id: 'succession', name: 'Estate Wills & Trusts' }
  ];

  const articles = [
    {
      title: "Understanding Alternative Investment Funds (AIF) in India 2026",
      excerpt: "An in-depth guide to Category II & III AIFs, pass-through taxation, liquidity cycles, and how non-correlated private assets fit into HNI portfolios.",
      date: "Aug 14, 2026",
      category: "alts",
      readTime: "6 min read",
      author: "Sanjay Deshmukh (CFA)"
    },
    {
      title: "How to Build a Volatility-Resilient Retirement Cashflow Stream",
      excerpt: "Learn how Systematic Withdrawal Plans (SWP) and asset duration matching shield your post-retirement corpus from market drawdowns.",
      date: "Jul 28, 2026",
      category: "retirement",
      readTime: "5 min read",
      author: "Anil J. Joshi (CFP)"
    },
    {
      title: "Estate Planning 101: Why Digital Wills & Family Trusts are Essential",
      excerpt: "Why digital Wills and private trusts prevent probate disputes and ensure your generational assets transition seamlessly to chosen heirs.",
      date: "Jul 15, 2026",
      category: "succession",
      readTime: "4 min read",
      author: "Meera Nair"
    },
    {
      title: "Tax Loss Harvesting: Offset Capital Gains with Zero Market Timing Risk",
      excerpt: "Step-by-step strategy for booking tax-saving losses before March 31st to offset short-term and long-term equity profits legally.",
      date: "Jun 20, 2026",
      category: "tax",
      readTime: "7 min read",
      author: "Anil J. Joshi (CFP)"
    }
  ];

  const faqs = [
    {
      q: "How are Crest Point Finance wealth advisors compensated?",
      a: "We operate on an institutional fee-based and trail distribution model registered with SEBI and AMFI. We disclose all fees upfront with complete transparency and zero hidden transaction markups."
    },
    {
      q: "Where does my investment money stay? Is my capital safe?",
      a: "Your capital never resides with Crest Point Finance. All funds are credited directly to SEBI-regulated AMCs and your personal depository accounts (CDSL/NSDL). Crest Point Finance acts purely as your authorized wealth advisory and monitoring desk."
    },
    {
      q: "What is the minimum portfolio size required to start wealth advisory?",
      a: "For our retail and milestone SIP plans, you can start from ₹1,000/month. For bespoke Discretionary PMS mandates, the SEBI statutory minimum is ₹50 Lakhs. For Alternative Investment Funds (AIF), the statutory minimum is ₹1 Crore."
    },
    {
      q: "How frequently do you rebalance portfolios?",
      a: "We perform formal quarterly portfolio audits. In addition, when macro market valuations or asset class weights deviate by more than ±5% from your target model, our advisory desk alerts you to execute rebalancing."
    }
  ];

  const filteredArticles = articles.filter(art => {
    const matchesCategory = activeCategory === 'all' || art.category === activeCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16 animate-fade-in-up">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0A192F] text-[#D4AF37] border border-[#D4AF37]/30 rounded-full text-xs font-bold uppercase tracking-wider">
          <BookOpen size={14} /> KNOWLEDGE & RESEARCH DESK
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#0A192F] tracking-tight">
          Financial Insights & Research Playbooks
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Access research notes, tax harvesting playbooks, and educational masterclasses published by our chartered analysts.
        </p>
      </div>

      {/* Downloadable Guides Ribbon */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: "HNI Guide to AIFs in India (2026 Edition)",
            type: "PDF Whitepaper • 18 Pages",
            desc: "Everything you need to know about Category II Private Credit & Cat III Long-Short funds.",
            icon: FileText
          },
          {
            title: "Retirement Freedom & FIRE Playbook",
            type: "PDF Guide • 14 Pages",
            desc: "Comprehensive blueprint on SWP cashflows, health wrappers, and longevity inflation math.",
            icon: ShieldCheck
          },
          {
            title: "Annual Tax Loss Harvesting Cheat Sheet",
            type: "PDF Blueprint • 8 Pages",
            desc: "Actionable checklist to offset capital gains and minimize tax leakage on compounding assets.",
            icon: Download
          }
        ].map((guide, idx) => {
          const Icon = guide.icon;
          return (
            <div key={idx} className="card-premium p-6 flex flex-col justify-between space-y-4 bg-gradient-to-br from-white to-slate-50">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#0A192F] text-[#D4AF37] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider block">{guide.type}</span>
                <h3 className="font-bold text-base text-[#0A192F]">{guide.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{guide.desc}</p>
              </div>
              <button 
                onClick={() => alert(`Downloading '${guide.title}'... Our advisory desk will also email you the full PDF pack.`)}
                className="w-full py-2.5 bg-slate-100 hover:bg-[#0A192F] hover:text-white rounded-xl text-xs font-bold text-slate-800 transition-all flex items-center justify-center gap-2"
              >
                <Download size={14} /> Download Free PDF
              </button>
            </div>
          );
        })}
      </div>

      {/* Search & Category Filter Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
          
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search research notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#0A192F] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {filteredArticles.map((art, idx) => (
            <div key={idx} className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4 hover:bg-white hover:shadow-md transition-all">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span className="text-[#D4AF37] font-bold uppercase">{art.category}</span>
                  <span>{art.readTime} • {art.date}</span>
                </div>
                <h3 className="font-bold text-base text-[#0A192F] leading-snug">{art.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">{art.excerpt}</p>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-xs">
                <span className="text-[11px] text-slate-500 font-medium">By {art.author}</span>
                <span className="font-bold text-[#0A192F] hover:text-[#D4AF37] flex items-center gap-1 cursor-pointer">
                  Read Analysis <ChevronRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ ACCORDION */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-md space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#0A192F]">Common Investor Inquiries</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3 pt-4">
          {faqs.map((faq, idx) => {
            const isExpanded = expandedFaq === idx;
            return (
              <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden transition-colors">
                <button
                  onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left font-bold text-sm text-[#0A192F] flex justify-between items-center gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className={`text-slate-400 transition-transform ${isExpanded ? 'rotate-180 text-[#D4AF37]' : ''}`} />
                </button>
                {isExpanded && (
                  <div className="p-4 sm:p-5 pt-0 text-xs text-slate-600 leading-relaxed bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
