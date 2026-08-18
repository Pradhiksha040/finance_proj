import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Percent, 
  HelpCircle, 
  ArrowRight, 
  Briefcase, 
  BookOpen, 
  ChevronRight, 
  Sparkles,
  FileCheck,
  Check,
  Award,
  Layers,
  TrendingUp,
  Wallet,
  Building,
  Lock,
  Compass
} from 'lucide-react';

export default function ServicesProducts({ initialTab = 'services', preSelectedProduct, setPage, setSelectedProduct }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [activeService, setActiveService] = useState('wealth');
  const [activeProduct, setActiveProduct] = useState('mfs');

  // Interactive Capital Matcher State
  const [capitalSize, setCapitalSize] = useState('50l_to_2cr');

  useEffect(() => {
    if (preSelectedProduct) {
      setActiveTab('products');
      if (preSelectedProduct.includes('PMS') || preSelectedProduct.includes('Portfolio')) {
        setActiveProduct('pms');
      } else if (preSelectedProduct.includes('AIF') || preSelectedProduct.includes('Alternative')) {
        setActiveProduct('aif');
      } else if (preSelectedProduct.includes('Mutual') || preSelectedProduct.includes('SIP')) {
        setActiveProduct('mfs');
      } else if (preSelectedProduct.includes('Tax') || preSelectedProduct.includes('Shield')) {
        setActiveTab('services');
        setActiveService('tax');
      } else if (preSelectedProduct.includes('Retirement')) {
        setActiveTab('services');
        setActiveService('retirement');
      }
    }
  }, [preSelectedProduct]);

  const services = {
    wealth: {
      title: "Wealth Management Advisory",
      tagline: "High-trust holistic portfolio architecture for families and HNIs",
      desc: "Our flagship Wealth Management service focuses on capital preservation, risk-adjusted outperformance, and custom multi-asset structures. We design a bespoke investment plan based on your family's cash flows, tax bracket, liquidity timeline, and generational growth objectives.",
      points: [
        "Unbiased fund manager selection across top 45 Indian AMCs and PMS houses",
        "Scientific asset allocation balancing Equities, Sovereign Debt, Gold, and Alts",
        "Quarterly disciplined portfolio rebalancing to harvest gains and reduce risk",
        "Consolidated single-sheet capital gains tracking for seamless tax auditing"
      ],
      idealFor: "Families, CXOs, and Business Owners with ₹50L+ investable surplus",
      deliverables: ["Custom Asset Allocation Blueprint", "Quarterly CIO Advisory Review", "Automated CAS Consolidation"]
    },
    planning: {
      title: "Financial Milestone Planning",
      tagline: "Life milestone roadmap and cashflow engineering",
      desc: "Financial planning connects your balance sheet to your future aspirations. We analyze your cash inflows, savings rates, and risk tolerance to construct a roadmap for major life milestones—ensuring you buy vacation homes, fund Ivy League educations, and build safety nets without debt anxiety.",
      points: [
        "Goal identification matching exact timeframe to appropriate asset duration",
        "Emergency reserves structuring with instant liquid corpus safety nets",
        "Children's higher education and marriage corpus accumulation formulas",
        "Comprehensive debt payoff planning and mortgage optimization"
      ],
      idealFor: "Salaried executives and growing families targeting structured milestones",
      deliverables: ["Financial Roadmap Report", "Milestone Tracking Dashboard", "SIP Automation Schedule"]
    },
    retirement: {
      title: "Retirement Architecture & FIRE",
      tagline: "Achieve complete financial independence with guaranteed inflation-proof cashflows",
      desc: "Retirement planning protects your lifestyle when active salary streams end. We calculate your inflation-adjusted post-retirement living cost and construct a robust, tax-efficient passive distribution stream (SWPs, dividend sheets, annuities, corporate FDs) to fund your lifestyle for 30+ years.",
      points: [
        "Target retirement corpus calculation matching longevity and lifestyle inflation",
        "Tax-advantaged capital compounding during active accumulation years",
        "Systematic Withdrawal Plan (SWP) setups for monthly tax-efficient payouts",
        "Downside risk mitigation to prevent core savings degradation in bear markets"
      ],
      idealFor: "Individuals aged 30-55 planning early retirement or financial freedom",
      deliverables: ["FIRE Corpus Calculation", "Post-Retirement SWP Blueprint", "Pension Tax Shield"]
    },
    tax: {
      title: "Tax Shield & Estate Wills",
      tagline: "Legally minimize tax leakage and protect generational wealth transfer",
      desc: "Taxes and probate bottlenecks eat into compound returns over decades. Our tax advisory integrates legal tax shelter options, efficient corporate dividend allocations, capital gains harvesting, and legally secure digital Wills to safeguard your legacy.",
      points: [
        "ELSS, National Pension Scheme (NPS), and tax-free bond allocation",
        "Strategic capital loss harvesting to offset equity and real estate gains",
        "Structured family trust designs to declare dividends tax-efficiently",
        "Digital Will drafting and executor assistance to prevent probate disputes"
      ],
      idealFor: "High-income earners, HNI families, and property owners",
      deliverables: ["Annual Tax Harvesting Audit", "Digital Will Document", "Trust Succession Advisory"]
    },
    familyoffice: {
      title: "Multi-Family Office Services",
      tagline: "Institutional governance for business dynasties and ultra-HNIs",
      desc: "For families with complex asset holdings across operating businesses, real estate, private equity, and liquid securities, we provide an institutional governance framework ensuring intergenerational longevity, risk containment, and philanthropy alignment.",
      points: [
        "Consolidated multi-entity balance sheet auditing and liquidity management",
        "Private debt and Pre-IPO deal syndication through regulated AIFs",
        "Family governance charter drafting and next-generation financial grooming",
        "Philanthropic foundation structuring and impact capital deployment"
      ],
      idealFor: "Ultra-HNIs and family business houses with ₹10 Cr+ net worth",
      deliverables: ["Family Governance Charter", "Syndicate Deal Access", "Direct CIO Access"]
    }
  };

  const products = {
    mfs: {
      title: "Curated Mutual Funds & Direct SIPs",
      category: "Liquid Wealth Accumulation",
      badge: "SEBI Registered MFD",
      desc: "We curate high-conviction Mutual Funds across flexi-cap, mid-cap, hybrid, and target maturity debt. Through automated Systematic Investment Plans (SIPs), you compound capital with disciplined rupee-cost averaging.",
      suitability: "Best for retail investors, family SIP goals, and short-term liquid reserves.",
      minTicket: "₹1,000 / month (SIP) or ₹10,000 (Lump-sum)",
      expectedReturn: "12% - 15% CAGR (Equity)",
      risk: "Moderate to High",
      keyHighlights: ["Direct AMFI registered distributor", "Zero upfront platform charges", "Instant redemption liquidity"]
    },
    pms: {
      title: "Portfolio Management Services (PMS)",
      category: "Bespoke Concentrated Equity Alpha",
      badge: "SEBI Regulated Mandate",
      desc: "PMS represents private portfolio management with direct demat equity stock ownership. Top fund houses construct concentrated portfolios of 15-25 high-conviction market leaders, targeting outsized benchmark alpha.",
      suitability: "Ideal for affluent HNIs and corporate treasuries seeking active equity outperformance.",
      minTicket: "₹50,00,000 (SEBI Statutory Minimum)",
      expectedReturn: "16% - 22% CAGR",
      risk: "High / Active",
      keyHighlights: ["Direct stock ownership in your Demat", "Quarterly direct fund manager calls", "Customized capital gains accounting"]
    },
    aif: {
      title: "Alternative Investment Funds (AIF - Cat II/III)",
      category: "Private Equity, Pre-IPO & Private Debt",
      badge: "Institutional Class",
      desc: "AIFs provide access to private equity, pre-IPO late-stage startups, venture debt, distressed credit, and structured real estate pools. These non-correlated private assets diversify risk away from public stock indices.",
      suitability: "Targeted at sophisticated HNIs and family offices aiming for premium yield streams.",
      minTicket: "₹1,00,00,000 (SEBI Statutory Minimum)",
      expectedReturn: "15% - 24% IRR",
      risk: "High / Illiquid",
      keyHighlights: ["Access to unlisted high-growth leaders", "Non-correlated public market hedge", "Pass-through tax efficiency"]
    },
    fds: {
      title: "Corporate FDs & Sovereign Gold Bonds (SGB)",
      category: "Guaranteed Capital Safety & Fixed Yield",
      badge: "AAA Rated & RBI Sovereign",
      desc: "High-grade corporate fixed deposits offer predictable returns with higher interest than traditional bank deposits. SGBs provide 2.5% annual interest plus 100% tax-free capital gains on redemption upon maturity.",
      suitability: "Suited for retirees, low-risk savers, or parking short-term business liquidity.",
      minTicket: "₹25,000 for Corporate FDs / 1 Gram for SGB",
      expectedReturn: "8.0% - 14.5% p.a.",
      risk: "Low / Sovereign",
      keyHighlights: ["AAA rated capital safety", "SGB capital gains 100% tax-free", "Monthly/quarterly interest payout options"]
    },
    insurance: {
      title: "Comprehensive Term Life & Health Wrappers",
      category: "Foundational Risk Shield",
      badge: "IRDAI Approved",
      desc: "Protecting your family's lifestyle from unforeseen health emergencies or loss of income is critical. We advise on pure Term Life plans with high claim settlement ratios and comprehensive zero-copay health floaters.",
      suitability: "A mandatory baseline protection layer for all family breadwinners.",
      minTicket: "Customized based on age & coverage limits",
      expectedReturn: "Pure Risk Protection",
      risk: "Zero Investment Risk",
      keyHighlights: ["99%+ claim settlement ratio insurers only", "Tax deduction under Sec 80C & 80D", "Zero commission conflict"]
    },
    wills: {
      title: "Estate Planning & Digital Wills",
      category: "Asset Preservation & Smooth Succession",
      badge: "Legal Compliance",
      desc: "Drafting a legally secure Will ensures that your wealth transitions smoothly to your chosen heirs without probate conflicts or court disputes. We provide digital Will drafting, executor advisory, and private trust structures.",
      suitability: "Essential for family heads, business owners, and property holders.",
      minTicket: "One-Time Legal Advisory Fee",
      expectedReturn: "Intergenerational Peace of Mind",
      risk: "Zero",
      keyHighlights: ["Legally compliant with Indian Succession Act", "Encrypted digital document storage", "Private family trust structuring"]
    }
  };

  const currentService = services[activeService];
  const currentProduct = products[activeProduct];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16 animate-fade-in-up">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0A192F] text-[#D4AF37] border border-[#D4AF37]/30 rounded-full text-xs font-bold uppercase tracking-wider">
          <Sparkles size={14} /> WEALTH ARCHITECTURE & VEHICLES
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#0A192F] tracking-tight">
          Institutional Solutions for Private Capital
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Explore our holistic advisory services or inspect specific regulated investment products tailored to your capital volume and risk profile.
        </p>
      </div>

      {/* Main Tab Toggle: Services vs Products */}
      <div className="flex justify-center">
        <div className="bg-slate-200 p-1.5 rounded-2xl flex gap-2 max-w-md w-full shadow-inner">
          <button
            onClick={() => setActiveTab('services')}
            className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'services'
                ? 'bg-[#0A192F] text-white shadow-md'
                : 'text-slate-600 hover:text-[#0A192F]'
            }`}
          >
            <Briefcase size={16} className={activeTab === 'services' ? 'text-[#D4AF37]' : ''} />
            <span>Advisory Services</span>
          </button>
          
          <button
            onClick={() => setActiveTab('products')}
            className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'products'
                ? 'bg-[#0A192F] text-white shadow-md'
                : 'text-slate-600 hover:text-[#0A192F]'
            }`}
          >
            <Layers size={16} className={activeTab === 'products' ? 'text-[#D4AF37]' : ''} />
            <span>Investment Products</span>
          </button>
        </div>
      </div>

      {/* TAB 1: ADVISORY SERVICES SHOWCASE */}
      {activeTab === 'services' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Services Sidebar Selector */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">Select Advisory Domain</h3>
            {Object.keys(services).map((key) => {
              const s = services[key];
              const isSelected = activeService === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveService(key)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#0A192F] text-white border-[#0A192F] shadow-lg translate-x-1'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <h4 className="font-bold text-sm">{s.title}</h4>
                    <p className={`text-[11px] mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                      {s.idealFor}
                    </p>
                  </div>
                  <ChevronRight size={16} className={isSelected ? 'text-[#D4AF37]' : 'text-slate-300'} />
                </button>
              );
            })}
          </div>

          {/* Service Detail Showcase Card */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-8 animate-fade-in-up">
            
            <div className="space-y-3 pb-6 border-b border-slate-100">
              <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider block">
                {currentService.tagline}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#0A192F]">
                {currentService.title}
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                {currentService.desc}
              </p>
            </div>

            {/* Core Value Deliverables */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm text-[#0A192F] uppercase tracking-wide">
                Key Strategic Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentService.points.map((pt, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
                    <Check className="text-[#10B981] flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-xs text-slate-700 leading-normal">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Client Deliverables Badges */}
            <div className="p-4 bg-[#FEF9E7] border border-[#D4AF37]/30 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <span className="text-[10px] font-bold text-[#0A192F] uppercase block">Client Deliverables Included:</span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {currentService.deliverables.map((deliv, idx) => (
                    <span key={idx} className="text-xs bg-white text-[#0A192F] font-semibold px-2.5 py-1 rounded-lg border border-[#D4AF37]/40 shadow-2xs">
                      ✓ {deliv}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setPage('contact')}
                className="btn-primary-gold px-8 py-3.5 text-xs font-bold shadow-md"
              >
                Schedule Consultation for {currentService.title}
              </button>
              <button
                onClick={() => setPage('planners')}
                className="px-6 py-3.5 border border-slate-300 hover:border-[#0A192F] text-[#0A192F] font-bold rounded-xl text-xs transition-colors"
              >
                Simulate Goal Numbers
              </button>
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: INVESTMENT PRODUCTS SHOWCASE */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Products Selector */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">Regulated Product Vehicles</h3>
            {Object.keys(products).map((key) => {
              const p = products[key];
              const isSelected = activeProduct === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveProduct(key)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#0A192F] text-white border-[#0A192F] shadow-lg translate-x-1'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm">{p.title}</h4>
                    </div>
                    <p className={`text-[10px] mt-0.5 font-medium ${isSelected ? 'text-[#D4AF37]' : 'text-slate-400'}`}>
                      Min: {p.minTicket}
                    </p>
                  </div>
                  <ChevronRight size={16} className={isSelected ? 'text-[#D4AF37]' : 'text-slate-300'} />
                </button>
              );
            })}
          </div>

          {/* Product Detail Card */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-8 animate-fade-in-up">
            
            <div className="space-y-3 pb-6 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#0A192F] text-white">
                  {currentProduct.badge}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {currentProduct.category}
                </span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#0A192F]">
                {currentProduct.title}
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                {currentProduct.desc}
              </p>
            </div>

            {/* Product Specifications Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Statutory Minimum</span>
                <span className="text-sm font-bold text-[#0A192F] mt-1 block">{currentProduct.minTicket}</span>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Target Yield / CAGR</span>
                <span className="text-sm font-bold text-[#10B981] mt-1 block font-mono">{currentProduct.expectedReturn}</span>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Risk Profile</span>
                <span className="text-sm font-bold text-slate-800 mt-1 block">{currentProduct.risk}</span>
              </div>
            </div>

            {/* Key Advantages */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-[#0A192F] uppercase tracking-wide">Key Product Merits</h4>
              <div className="space-y-2">
                {currentProduct.keyHighlights.map((hl, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                    <Check className="text-[#10B981]" size={16} />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Suitability Box */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600">
              <strong className="text-slate-900 block mb-1">Investor Suitability:</strong>
              {currentProduct.suitability}
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setPage('contact')}
                className="btn-primary-gold px-8 py-3.5 text-xs font-bold shadow-md"
              >
                Inquire About {currentProduct.title}
              </button>
              <button
                onClick={() => setPage('knowledge')}
                className="px-6 py-3.5 border border-slate-300 hover:border-[#0A192F] text-[#0A192F] font-bold rounded-xl text-xs transition-colors"
              >
                Read Whitepapers & Due Diligence
              </button>
            </div>

          </div>

        </div>
      )}

      {/* 3. INTERACTIVE CAPITAL MATCHER TOOL */}
      <div className="bg-gradient-to-r from-[#0A192F] via-[#162C4E] to-[#0A192F] text-white p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/30 shadow-2xl space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">INSTANT VEHICLE MATCHER</span>
          <h3 className="text-2xl sm:text-3xl font-serif font-black text-white">Find Products Matching Your Capital Bracket</h3>
          <p className="text-xs sm:text-sm text-slate-300">Select your investable liquid surplus to view permitted vehicles.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
          {[
            { id: 'below_25l', label: '< ₹25 Lakhs' },
            { id: '25l_to_50l', label: '₹25 Lakhs - ₹50 Lakhs' },
            { id: '50l_to_2cr', label: '₹50 Lakhs - ₹2 Crores' },
            { id: 'above_2cr', label: '₹2 Crores+' }
          ].map((cap) => (
            <button
              key={cap.id}
              onClick={() => setCapitalSize(cap.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                capitalSize === cap.id
                  ? 'bg-[#D4AF37] text-[#0A192F] border-[#D4AF37] shadow-md scale-105'
                  : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
              }`}
            >
              {cap.label}
            </button>
          ))}
        </div>

        {/* Dynamic Recommendation Output */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15 max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Primary Recommended Vehicle</span>
            <span className="font-bold text-sm text-[#D4AF37] mt-1 block">
              {capitalSize === 'below_25l' && 'Direct FlexiCap MFs & SGBs'}
              {capitalSize === '25l_to_50l' && 'Multi-Cap MFs & Corporate AAA FDs'}
              {capitalSize === '50l_to_2cr' && 'Discretionary PMS Alpha & MFs'}
              {capitalSize === 'above_2cr' && 'Cat II/III AIFs & Bespoke PMS'}
            </span>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Regulatory SEBI Tier</span>
            <span className="font-bold text-sm text-white mt-1 block">
              {capitalSize === 'below_25l' ? 'Retail / HNI Class' : capitalSize === '50l_to_2cr' ? 'PMS Qualified Mandate' : 'Accredited Institutional Tier'}
            </span>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Advisory Mechanism</span>
            <span className="font-bold text-sm text-[#10B981] mt-1 block">
              {capitalSize === 'above_2cr' ? 'Dedicated Private Banker' : 'Certified CFP Wealth Manager'}
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
