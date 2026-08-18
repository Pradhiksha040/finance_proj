import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  FileText, 
  PiggyBank, 
  ChevronRight, 
  Star, 
  Award, 
  Users, 
  Search,
  ArrowRight,
  Download,
  CheckCircle2,
  Clock,
  Sparkles,
  Lock,
  Compass,
  BarChart3,
  Sliders,
  Wallet,
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { LogoIcon } from './Logo';

export default function Home({ setPage, setSelectedProduct, onOpenDemo }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Interactive 60-Second Investor Archetype Profiler State
  const [riskAnswers, setRiskAnswers] = useState({
    horizon: 'long',
    reaction: 'buy',
    goal: 'growth'
  });
  const [calculatedProfile, setCalculatedProfile] = useState(null);

  const testimonials = [
    {
      name: "Rajesh Vardhan",
      role: "Managing Director, Vardhan Logistics",
      text: "Crest Point Finance has managed our corporate treasury and my family's private wealth for over 7 years. Their unbiased approach to asset allocation and risk management has preserved our capital during severe market swings.",
      rating: 5,
      avatar: "RV",
      portfolio: "Managed Family Wealth: ₹12 Cr+",
      city: "Mumbai"
    },
    {
      name: "Dr. Sunita Deshmukh",
      role: "Senior Consultant Cardiologist",
      text: "As a medical professional, I have very little time to track the financial markets. Their Retirement Planner gave me a clear picture of the corpus I needed. Their advisory team is deeply professional, client-focused, and transparent.",
      rating: 5,
      avatar: "SD",
      portfolio: "Retirement & Direct MFs: ₹5.5 Cr+",
      city: "Pune"
    },
    {
      name: "Amit & Priya Sharma",
      role: "Global Technology Directors",
      text: "We started our investment journey with a small SIP. The team guided us with goal planning for our children's Ivy League education and our retirement villa. Their unified portal makes tracking our progress effortless.",
      rating: 5,
      avatar: "AP",
      portfolio: "Consolidated Family Folio: ₹8 Cr+",
      city: "New Delhi"
    }
  ];

  const handleCalculateProfile = (e) => {
    e.preventDefault();
    if (riskAnswers.reaction === 'sell' || riskAnswers.horizon === 'short') {
      setCalculatedProfile({
        archetype: "Conservative Capital Preserver",
        equity: "30%",
        debt: "50%",
        gold: "15%",
        alts: "5%",
        expectedReturn: "9.5% - 11.0% p.a.",
        desc: "Focused on minimal drawdowns, capital preservation, and inflation-hedged regular cashflows."
      });
    } else if (riskAnswers.reaction === 'hold' || riskAnswers.horizon === 'medium') {
      setCalculatedProfile({
        archetype: "Balanced Compounder",
        equity: "60%",
        debt: "25%",
        gold: "10%",
        alts: "5%",
        expectedReturn: "13.0% - 15.0% p.a.",
        desc: "Optimal risk-adjusted balance between long-term equity growth and fixed income ballast."
      });
    } else {
      setCalculatedProfile({
        archetype: "Aggressive Alpha Growth",
        equity: "75%",
        debt: "10%",
        gold: "5%",
        alts: "10%",
        expectedReturn: "16.0% - 19.5% p.a.",
        desc: "Maximized compound growth potential targeting high equity and alternative investment allocation."
      });
    }
  };

  const recentBlogs = [
    {
      title: "Understanding Alternative Investment Funds (AIF) in India 2026",
      excerpt: "An in-depth guide to Category II & III AIFs, tax pass-through structures, and non-correlated returns for HNIs.",
      date: "Aug 14, 2026",
      category: "HNIs & AIFs",
      readTime: "6 min read"
    },
    {
      title: "How to Build a Volatility-Resilient Retirement Cashflow Stream",
      excerpt: "Learn how Systematic Withdrawal Plans (SWP) and asset rebalancing shield your post-retirement lifestyle from drawdowns.",
      date: "Jul 28, 2026",
      category: "Retirement",
      readTime: "5 min read"
    },
    {
      title: "Estate Planning 101: Digital Wills & Family Trust Succession",
      excerpt: "Why structured estate planning is vital for smooth generational transfer without probate bottlenecks.",
      date: "Jul 15, 2026",
      category: "Estate Planning",
      readTime: "4 min read"
    }
  ];

  return (
    <div className="w-full space-y-0">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0A192F] via-[#0D203D] to-[#0A192F] py-20 md:py-28 text-white">
        
        {/* Ambient Glowing Meshes */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#1E3A8A]/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.08),transparent_50%)] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left animate-fade-in-up">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 border border-[#D4AF37]/40 rounded-full text-white text-xs font-semibold tracking-wide backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping"></span>
              <Award size={14} className="text-[#D4AF37]" /> 
              <span>SEBI REGISTERED WEALTH ADVISORY • ₹1,500+ CR AUA</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black leading-[1.1] text-white">
              Preserve. Protect. <br />
              <span className="shimmer-text">
                Compound Generational Wealth.
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-slate-300 font-normal max-w-xl leading-relaxed">
              We are an independent, research-backed wealth advisory firm. We help families, business owners, and corporate treasuries build resilient multi-asset portfolios with absolute fiduciary transparency.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button 
                onClick={() => setPage('planners')} 
                className="btn-primary-gold px-8 py-4 text-sm font-bold tracking-wide group"
              >
                Launch Goal Planners 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={() => setPage('contact')} 
                className="btn-navy-lux px-7 py-4 text-sm font-semibold border-white/20 hover:border-[#D4AF37]"
              >
                Book Private Consultation
              </button>

              <button 
                onClick={onOpenDemo}
                className="px-5 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/20 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:text-[#D4AF37]"
              >
                <Sparkles size={16} className="text-[#D4AF37]" /> Try Demo Portal
              </button>
            </div>
            
            {/* Key Performance Metric Badges */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-white/15 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">₹1,500Cr+</p>
                <p className="text-[11px] sm:text-xs text-slate-400 font-medium">Assets Under Advisory</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-[#D4AF37] tracking-tight">2,500+</p>
                <p className="text-[11px] sm:text-xs text-slate-400 font-medium">Families Advised</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">99.4%</p>
                <p className="text-[11px] sm:text-xs text-slate-400 font-medium">Client Retention</p>
              </div>
            </div>

          </div>
          
          {/* Right Column: Interactive 3D Portfolio Glassmorphism Card */}
          <div className="lg:col-span-5 relative animate-fade-in-up">
            
            <div className="relative w-full max-w-md mx-auto card-dark-premium p-6 sm:p-8 backdrop-blur-xl border border-[#D4AF37]/30">
              
              {/* Card Header */}
              <div className="flex justify-between items-center pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1.5 shadow-md">
                    <LogoIcon variant="dark" className="w-full h-full" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Consolidated Family Portfolio</h4>
                    <p className="text-[10px] text-slate-400">Institutional Multi-Asset Mandate</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30 rounded-full text-[11px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
                  +18.6% XIRR
                </div>
              </div>

              {/* Total Balance Value */}
              <div className="my-5">
                <span className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Total Portfolio Valuation</span>
                <p className="text-3xl sm:text-4xl font-black text-white mt-1 font-mono tracking-tight">₹1,48,50,000</p>
                <div className="flex items-center gap-2 text-xs text-[#10B981] font-semibold mt-1">
                  <ArrowUpRight size={14} /> +₹43,50,000 total wealth gained (41.4% gain)
                </div>
              </div>

              {/* Dynamic Asset Class Distribution Visualizer */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between text-xs text-slate-300 font-semibold">
                  <span>Asset Allocation Mix</span>
                  <span className="text-[#D4AF37]">Dynamic Rebalanced</span>
                </div>

                {/* Stacked Colored Bar */}
                <div className="w-full h-3.5 bg-slate-800 rounded-full flex overflow-hidden p-0.5 gap-0.5">
                  <div className="bg-[#D4AF37] h-full rounded-l-full" style={{ width: '45%' }} title="FlexiCap Equities (45%)"></div>
                  <div className="bg-[#10B981] h-full" style={{ width: '25%' }} title="PMS Alpha Mandate (25%)"></div>
                  <div className="bg-[#F59E0B] h-full" style={{ width: '15%' }} title="Sovereign Gold Bonds (15%)"></div>
                  <div className="bg-[#64748B] h-full rounded-r-full" style={{ width: '15%' }} title="Arbitrage & Liquid (15%)"></div>
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]"></span>
                    <span>Equity MFs: <strong className="text-white">45%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                    <span>PMS Mandate: <strong className="text-white">25%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                    <span>Sovereign Gold: <strong className="text-white">15%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#64748B]"></span>
                    <span>High-Yield Debt: <strong className="text-white">15%</strong></span>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Feature Tag */}
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1"><Lock size={12} className="text-[#D4AF37]" /> Bank-Grade 256-Bit SSL</span>
                <button 
                  onClick={onOpenDemo} 
                  className="text-[#D4AF37] hover:underline font-semibold flex items-center gap-1"
                >
                  Inspect Full Demo <ChevronRight size={14} />
                </button>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* 2. LIVE ASSET CLASS PERFORMANCE BENCHMARK MATRIX */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <ScrollReveal>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#D4AF37] tracking-wider uppercase">RESEARCH DESK BENCHMARKS</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0A192F]">Asset Class Compounding Matrix</h2>
                <p className="text-slate-500 text-xs sm:text-sm max-w-xl">
                  Historical annualized compounding metrics across strategic Indian and global asset classes.
                </p>
              </div>
              <button 
                onClick={() => setPage('services')}
                className="text-xs font-bold text-[#0A192F] hover:text-[#D4AF37] flex items-center gap-1 transition-colors"
              >
                Explore Product Vehicles <ChevronRight size={14} />
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                asset: "Flexi-Cap Direct Equities",
                cagr3y: "+18.4% p.a.",
                cagr5y: "+16.2% p.a.",
                risk: "Moderate-High",
                idealFor: "Wealth Accumulation & Long-Term SIPs",
                color: "border-l-4 border-l-[#D4AF37]"
              },
              {
                asset: "Discretionary PMS Alpha",
                cagr3y: "+22.8% p.a.",
                cagr5y: "+19.5% p.a.",
                risk: "High / Active",
                idealFor: "HNIs seeking direct concentrated equity",
                color: "border-l-4 border-l-[#0A192F]"
              },
              {
                asset: "Sovereign Gold Bonds (SGB)",
                cagr3y: "+14.5% p.a.",
                cagr5y: "+13.8% p.a.",
                risk: "Low-Sovereign",
                idealFor: "Inflation protection + 2.5% fixed coupon",
                color: "border-l-4 border-l-[#F59E0B]"
              },
              {
                asset: "Category II Private Credit (AIF)",
                cagr3y: "+15.5% p.a.",
                cagr5y: "+14.8% p.a.",
                risk: "Structured Yield",
                idealFor: "Predictable monthly/quarterly coupon yield",
                color: "border-l-4 border-l-[#10B981]"
              }
            ].map((item, idx) => (
              <div key={idx} className={`card-premium p-5 space-y-3 ${item.color}`}>
                <h4 className="font-bold text-sm text-[#0A192F]">{item.asset}</h4>
                <div className="flex justify-between items-baseline pt-1">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">3Y Annualized</span>
                    <span className="text-base font-black text-[#10B981] font-mono">{item.cagr3y}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">5Y Annualized</span>
                    <span className="text-base font-bold text-[#0A192F] font-mono">{item.cagr5y}</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                  <span className="block font-medium text-slate-700">Suitability:</span>
                  <span>{item.idealFor}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE 60-SECOND INVESTOR RISK PROFILER */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
              <span className="text-xs font-bold text-[#D4AF37] tracking-wider uppercase">INSTANT ASSET MAPPING</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#0A192F]">Discover Your Ideal Asset Allocation</h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Answer 3 quick questions to receive a scientifically matched portfolio asset distribution model.
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
            
            {/* Form Column */}
            <form onSubmit={handleCalculateProfile} className="md:col-span-7 p-6 sm:p-8 space-y-6">
              
              {/* Question 1 */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                  1. What is your primary investment goal?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'preservation', label: 'Capital Safety' },
                    { id: 'growth', label: 'Balanced Growth' },
                    { id: 'aggressive', label: 'Max Alpha' }
                  ].map((opt) => (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setRiskAnswers(prev => ({ ...prev, goal: opt.id }))}
                      className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                        riskAnswers.goal === opt.id 
                          ? 'bg-[#0A192F] text-white border-[#0A192F] shadow-sm' 
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2 */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                  2. What is your intended investment timeframe?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'short', label: '< 3 Years' },
                    { id: 'medium', label: '3 - 7 Years' },
                    { id: 'long', label: '7+ Years' }
                  ].map((opt) => (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setRiskAnswers(prev => ({ ...prev, horizon: opt.id }))}
                      className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                        riskAnswers.horizon === opt.id 
                          ? 'bg-[#0A192F] text-white border-[#0A192F] shadow-sm' 
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 3 */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                  3. If equity markets drop 15% in a quarter, you:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'sell', label: 'Exit to Safe Debt' },
                    { id: 'hold', label: 'Stay Invested' },
                    { id: 'buy', label: 'Buy More on Dip' }
                  ].map((opt) => (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setRiskAnswers(prev => ({ ...prev, reaction: opt.id }))}
                      className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                        riskAnswers.reaction === opt.id 
                          ? 'bg-[#0A192F] text-white border-[#0A192F] shadow-sm' 
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-primary-gold py-3.5 text-xs font-bold tracking-wide"
              >
                Generate Tailored Allocation Model
              </button>

            </form>

            {/* Results Column */}
            <div className="md:col-span-5 bg-gradient-to-br from-[#0A192F] to-[#162C4E] text-white p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-700">
              
              {calculatedProfile ? (
                <div className="space-y-5 animate-fade-in-up">
                  <div>
                    <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-wider block">YOUR MATCHED ARCHETYPE</span>
                    <h3 className="text-xl font-bold text-white mt-1">{calculatedProfile.archetype}</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{calculatedProfile.desc}</p>
                  </div>

                  {/* Allocation Bars */}
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between font-semibold">
                      <span>Equities (MF & PMS):</span>
                      <span className="text-[#D4AF37]">{calculatedProfile.equity}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Fixed Income / Corporate Debt:</span>
                      <span className="text-slate-300">{calculatedProfile.debt}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Sovereign Gold (SGB):</span>
                      <span className="text-amber-400">{calculatedProfile.gold}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Alternative Assets (AIF):</span>
                      <span className="text-emerald-400">{calculatedProfile.alts}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-white/10 rounded-xl border border-white/15">
                    <span className="text-[10px] text-slate-400 uppercase block font-medium">Expected Long-Term Return:</span>
                    <span className="text-base font-bold text-[#10B981] font-mono">{calculatedProfile.expectedReturn}</span>
                  </div>

                  <button
                    onClick={() => setPage('contact')}
                    className="w-full py-2.5 bg-white text-[#0A192F] hover:bg-slate-100 rounded-xl text-xs font-bold transition-colors"
                  >
                    Implement This Allocation With Us
                  </button>
                </div>
              ) : (
                <div className="my-auto text-center space-y-3 py-8">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#D4AF37] flex items-center justify-center mx-auto">
                    <Compass size={24} />
                  </div>
                  <h4 className="font-bold text-sm text-white">Your Strategy Matrix Awaits</h4>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                    Select your investment parameters on the left and click generate to reveal your custom asset split.
                  </p>
                </div>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* 4. FIDUCIARY PILLARS & CORE COMMITMENT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
              <span className="text-xs font-bold text-[#D4AF37] tracking-wider uppercase">OUR FIDUCIARY OATH</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#0A192F]">Built on Client Trust & Research Rigor</h2>
              <div className="w-16 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Unlike transactional brokers driven by product commissions, our advisory desk operates on unbiased asset duration matching, tax efficiency, and long-term capital protection.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <ScrollReveal delay={100}>
              <div className="card-premium p-8 space-y-4 relative overflow-hidden group">
                <div className="w-14 h-14 bg-[#0A192F] text-[#D4AF37] rounded-2xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <ShieldCheck size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#0A192F]">Fiduciary Mandate</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  As fee-based wealth advisors, our interests are 100% aligned with yours. We evaluate mutual funds, PMS strategies, and bond issuances solely on risk-adjusted alpha.
                </p>
                <div className="pt-2 text-xs font-bold text-[#D4AF37] flex items-center gap-1">
                  <span>Zero Commission Pressure</span> <ChevronRight size={14} />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="card-premium p-8 space-y-4 relative overflow-hidden group">
                <div className="w-14 h-14 bg-[#0A192F] text-[#D4AF37] rounded-2xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <TrendingUp size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#0A192F]">Dynamic Asset Rebalancing</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We actively rebalance your portfolio across market cycles. When equities run hot, we lock in gains into sovereign debt; when markets correct, we accumulate quality equities.
                </p>
                <div className="pt-2 text-xs font-bold text-[#D4AF37] flex items-center gap-1">
                  <span>Quarterly Rebalance Reviews</span> <ChevronRight size={14} />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="card-premium p-8 space-y-4 relative overflow-hidden group">
                <div className="w-14 h-14 bg-[#0A192F] text-[#D4AF37] rounded-2xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <FileText size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#0A192F]">Single Family Statement</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Consolidate all family investments across different AMCs, Demat accounts, PMS mandates, and insurance policies into a single weekly audit sheet and tax ledger.
                </p>
                <div className="pt-2 text-xs font-bold text-[#D4AF37] flex items-center gap-1">
                  <span>Automated Tax Auditing</span> <ChevronRight size={14} />
                </div>
              </div>
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* 5. SERVICES & PRODUCTS SHOWROOM PREVIEW */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div className="space-y-3">
                <span className="text-xs font-bold text-[#D4AF37] tracking-wider uppercase">COMPREHENSIVE ADVISORY</span>
                <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#0A192F]">Core Advisory Pillars & Vehicles</h2>
                <p className="text-slate-500 max-w-xl text-sm">
                  Tailored solutions engineered to manage every lifecycle stage of personal, family, and institutional wealth.
                </p>
              </div>
              <button 
                onClick={() => setPage('services')} 
                className="mt-4 md:mt-0 flex items-center gap-1.5 text-xs font-bold text-[#0A192F] hover:text-[#D4AF37] transition-colors"
              >
                View Full Product Showroom <ChevronRight size={16} />
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: 'wealth',
                title: "Wealth Management",
                desc: "High-trust holistic multi-asset portfolio advisory balancing capital preservation and real equity growth.",
                minTicket: "₹50L+ Liquid Assets",
                tag: "HNIs & Families"
              },
              {
                id: 'planning',
                title: "Financial Milestone Planning",
                desc: "Objective roadmap mapping for children's Ivy League education, vacation estates, and emergency liquidity cushions.",
                minTicket: "₹25,000 / month SIP",
                tag: "Life Milestones"
              },
              {
                id: 'retirement',
                title: "Retirement Architecture",
                desc: "Inflation-adjusted corpus accumulation and tax-efficient Systematic Withdrawal (SWP) cashflow setups.",
                minTicket: "Corpus ₹1 Cr+",
                tag: "Financial Independence"
              },
              {
                id: 'tax',
                title: "Tax Shield & Estate Wills",
                desc: "Strategic capital loss harvesting, tax-sheltered allocation, and smooth digital will drafting for succession.",
                minTicket: "All Portfolios",
                tag: "Wealth Protection"
              }
            ].map((srv, idx) => (
              <div key={idx} className="card-premium p-6 flex flex-col justify-between space-y-4 hover:border-[#D4AF37]">
                <div className="space-y-3">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">
                    {srv.tag}
                  </span>
                  <h3 className="text-lg font-bold text-[#0A192F]">{srv.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">{srv.desc}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">{srv.minTicket}</span>
                  <button 
                    onClick={() => { setSelectedProduct(srv.title); setPage('services'); }}
                    className="p-2 rounded-lg bg-[#0A192F] text-white hover:bg-[#D4AF37] hover:text-[#0A192F] transition-colors"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. VERIFIED CLIENT TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
              <span className="text-xs font-bold text-[#D4AF37] tracking-wider uppercase">CLIENT VOICES</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#0A192F]">Trusted by Over 2,500 Families</h2>
              <div className="w-16 h-1 bg-[#D4AF37] mx-auto rounded-full"></div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="card-premium p-8 flex flex-col justify-between space-y-6 relative">
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex gap-1 text-[#D4AF37]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#D4AF37" />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed italic">
                    "{t.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#0A192F] text-[#D4AF37] font-bold flex items-center justify-center text-sm border-2 border-[#D4AF37]">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#0A192F]">{t.name}</h4>
                    <p className="text-[11px] text-slate-500">{t.role} • {t.city}</p>
                    <p className="text-[10px] text-[#10B981] font-semibold">{t.portfolio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. KNOWLEDGE & RESEARCH ARTICLES PREVIEW */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div className="space-y-3">
                <span className="text-xs font-bold text-[#D4AF37] tracking-wider uppercase">MARKET INSIGHTS</span>
                <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#0A192F]">Wealth Insights & Research</h2>
                <p className="text-slate-500 max-w-xl text-sm">
                  Whitepapers and analytical notes authored by our CFA/CFP certified advisory desk.
                </p>
              </div>
              <button 
                onClick={() => setPage('knowledge')} 
                className="mt-4 md:mt-0 flex items-center gap-1.5 text-xs font-bold text-[#0A192F] hover:text-[#D4AF37] transition-colors"
              >
                Explore Knowledge Hub <ChevronRight size={16} />
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentBlogs.map((b, idx) => (
              <div key={idx} className="card-premium p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span className="text-[#D4AF37] font-bold uppercase">{b.category}</span>
                    <span>{b.readTime}</span>
                  </div>
                  <h3 className="font-bold text-base text-[#0A192F] leading-snug">{b.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">{b.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-slate-400 text-[11px]">{b.date}</span>
                  <button 
                    onClick={() => setPage('knowledge')} 
                    className="font-bold text-[#0A192F] hover:text-[#D4AF37] flex items-center gap-1"
                  >
                    Read Note <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. CALL TO ACTION BANNER */}
      <section className="bg-gradient-to-r from-[#0A192F] via-[#162C4E] to-[#0A192F] py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center space-y-6 relative z-10">
          
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">TAKE THE NEXT STEP</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-black leading-tight text-white">
            Align Your Capital with Your Life Goals.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Schedule a confidential 30-minute consultation with our senior wealth advisors. We will review your existing portfolio, check for tax leakage, and outline an asset rebalancing plan.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <button 
              onClick={() => setPage('contact')} 
              className="btn-primary-gold px-8 py-4 text-sm font-bold shadow-xl"
            >
              Book Complimentary Wealth Audit
            </button>
            <button 
              onClick={() => setPage('planners')} 
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl text-sm transition-all"
            >
              Explore SIP & Retirement Planners
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
