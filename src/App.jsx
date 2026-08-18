import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  TrendingUp, 
  MessageSquare, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldAlert, 
  Check, 
  ArrowRight, 
  ExternalLink, 
  ChevronRight, 
  Lock, 
  UserPlus, 
  Sparkles, 
  ArrowUp,
  Search,
  Award,
  Download,
  Wallet,
  Building,
  Layers,
  HelpCircle,
  PhoneCall
} from 'lucide-react';

// Component Imports
import Home from './components/Home';
import { About, Knowledge } from './components/AboutKnowledge';
import ServicesProducts from './components/ServicesProducts';
import GoalPlanners from './components/GoalPlanners';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Logo, { LogoIcon } from './components/Logo';
import DemoDashboard from './components/DemoDashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showDemoDashboard, setShowDemoDashboard] = useState(false);
  const [showWhatsappWindow, setShowWhatsappWindow] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Modal forms states
  const [loginCreds, setLoginCreds] = useState({ username: '', password: '' });
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [signupForm, setSignupForm] = useState({ name: '', email: '', phone: '', pan: '' });
  const [signupSuccess, setSignupSuccess] = useState(false);
  
  // WhatsApp chat text
  const [chatMessage, setChatMessage] = useState('');

  // Scroll listener for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  }, [currentPage]);

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setSelectedProduct('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginCreds.username || !loginCreds.password) {
      setLoginError('Credentials cannot be empty.');
      return;
    }
    setLoginError('');
    setLoginSuccess(true);
    setTimeout(() => {
      setShowLoginModal(false);
      setLoginSuccess(false);
      setLoginCreds({ username: '', password: '' });
      setShowDemoDashboard(true);
    }, 1200);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (!signupForm.name || !signupForm.email || !signupForm.phone || !signupForm.pan) {
      return;
    }
    setSignupSuccess(true);
    setTimeout(() => {
      setShowSignupModal(false);
      setSignupSuccess(false);
      setSignupForm({ name: '', email: '', phone: '', pan: '' });
      setShowDemoDashboard(true);
    }, 1800);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setTimeout(() => {
        setNewsletterSuccess(false);
        setNewsletterEmail('');
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between font-sans text-[#0F172A]">
      
      {/* 1. LIVE MARKET TICKER TOP BAR */}
      <div className="bg-[#050D1A] text-white border-b border-white/10 text-[11px] py-1.5 px-4 overflow-hidden relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-2 flex-shrink-0 pr-4 border-r border-slate-700">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            <span className="font-bold text-[#D4AF37] tracking-wider uppercase text-[10px]">MARKETS LIVE</span>
          </div>

          <div className="overflow-hidden flex-grow px-4">
            <div className="animate-ticker flex items-center gap-8 whitespace-nowrap">
              <span className="flex items-center gap-1.5 font-mono">
                <strong className="text-slate-300">NIFTY 50:</strong> 24,842.15 <span className="text-[#10B981] font-bold">+142.30 (+0.58%)</span>
              </span>
              <span className="flex items-center gap-1.5 font-mono">
                <strong className="text-slate-300">SENSEX:</strong> 81,390.60 <span className="text-[#10B981] font-bold">+480.10 (+0.59%)</span>
              </span>
              <span className="flex items-center gap-1.5 font-mono">
                <strong className="text-slate-300">SOVEREIGN GOLD:</strong> ₹72,650/10g <span className="text-[#D4AF37] font-bold">+₹280 (+0.39%)</span>
              </span>
              <span className="flex items-center gap-1.5 font-mono">
                <strong className="text-slate-300">10Y G-SEC:</strong> 6.89% <span className="text-[#10B981] font-bold">-0.02%</span>
              </span>
              <span className="flex items-center gap-1.5 font-mono">
                <strong className="text-slate-300">USD/INR:</strong> 83.88 <span className="text-slate-400 font-bold">-0.04</span>
              </span>
              <span className="flex items-center gap-1.5 font-mono">
                <strong className="text-slate-300">S&P 500:</strong> 5,680.20 <span className="text-[#10B981] font-bold">+24.60 (+0.44%)</span>
              </span>

              {/* Duplicate for seamless infinite loop */}
              <span className="flex items-center gap-1.5 font-mono">
                <strong className="text-slate-300">NIFTY 50:</strong> 24,842.15 <span className="text-[#10B981] font-bold">+142.30 (+0.58%)</span>
              </span>
              <span className="flex items-center gap-1.5 font-mono">
                <strong className="text-slate-300">SENSEX:</strong> 81,390.60 <span className="text-[#10B981] font-bold">+480.10 (+0.59%)</span>
              </span>
              <span className="flex items-center gap-1.5 font-mono">
                <strong className="text-slate-300">SOVEREIGN GOLD:</strong> ₹72,650/10g <span className="text-[#D4AF37] font-bold">+₹280 (+0.39%)</span>
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3 pl-4 border-l border-slate-700 text-[11px] text-slate-300 flex-shrink-0">
            <span className="flex items-center gap-1"><PhoneCall size={12} className="text-[#D4AF37]" /> Desk: +91 77210 11555</span>
          </div>

        </div>
      </div>

      {/* 2. STICKY TOP NAVBAR */}
      <header className="sticky top-0 z-40 w-full bg-[#0A192F]/95 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-xl text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <Logo variant="light" layout="horizontal" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold tracking-wide text-slate-300">
            {[
              { id: 'home', name: 'Home' },
              { id: 'about', name: 'About Us' },
              { id: 'services', name: 'Services' },
              { id: 'products', name: 'Products' },
              { id: 'planners', name: 'Goal Planners' },
              { id: 'knowledge', name: 'Knowledge Hub' },
              { id: 'careers', name: 'Careers' },
              { id: 'contact', name: 'Contact' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`transition-all duration-200 py-1.5 px-2.5 rounded-lg ${
                  currentPage === link.id 
                    ? 'text-[#D4AF37] bg-white/10 shadow-xs' 
                    : 'hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <button 
              onClick={() => setShowDemoDashboard(true)}
              className="px-3.5 py-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white hover:text-[#D4AF37] text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
            >
              <Sparkles size={13} className="text-[#D4AF37]" /> Demo Portal
            </button>
            
            <button 
              onClick={() => setShowLoginModal(true)}
              className="px-3.5 py-2 border border-slate-600 hover:border-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Lock size={12} className="text-[#D4AF37]" /> Client Login
            </button>

            <button 
              onClick={() => setShowSignupModal(true)}
              className="btn-primary-gold px-4 py-2 text-xs font-black shadow-md tracking-wide"
            >
              <UserPlus size={13} /> Invest Now
            </button>
          </div>

          {/* Mobile hamburger menu button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="lg:hidden text-white hover:text-[#D4AF37] focus:outline-none p-2 bg-white/10 border border-white/20 rounded-xl"
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden w-full bg-[#0A192F] border-t border-slate-700 shadow-2xl py-6 animate-fade-in-up">
            <div className="max-w-md mx-auto px-6 flex flex-col gap-3 text-sm font-bold text-slate-300">
              {[
                { id: 'home', name: 'Home' },
                { id: 'about', name: 'About Us' },
                { id: 'services', name: 'Advisory Services' },
                { id: 'products', name: 'Investment Products' },
                { id: 'planners', name: 'Goal Planners' },
                { id: 'knowledge', name: 'Knowledge Hub' },
                { id: 'careers', name: 'Careers' },
                { id: 'contact', name: 'Contact Desks' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left py-2.5 px-3 rounded-xl hover:text-[#D4AF37] hover:bg-white/5 flex items-center justify-between ${
                    currentPage === link.id ? 'text-[#D4AF37] bg-white/10' : ''
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight size={14} />
                </button>
              ))}

              <button 
                onClick={() => { setIsMobileMenuOpen(false); setShowDemoDashboard(true); }}
                className="w-full py-3 bg-white/10 border border-[#D4AF37]/30 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 mt-2"
              >
                <Sparkles size={14} className="text-[#D4AF37]" /> Explore Interactive Demo Portal
              </button>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); setShowLoginModal(true); }}
                  className="w-full py-3 border border-slate-600 text-xs font-bold rounded-xl text-center text-white"
                >
                  Client Login
                </button>
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); setShowSignupModal(true); }}
                  className="btn-primary-gold w-full py-3 text-xs font-bold rounded-xl text-center"
                >
                  Invest Now
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 3. MAIN PAGE ROUTER */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <Home 
            setPage={setCurrentPage} 
            setSelectedProduct={setSelectedProduct} 
            onOpenDemo={() => setShowDemoDashboard(true)} 
          />
        )}
        {currentPage === 'about' && <About setPage={setCurrentPage} />}
        {currentPage === 'services' && (
          <ServicesProducts 
            initialTab="services" 
            preSelectedProduct={selectedProduct}
            setPage={setCurrentPage} 
            setSelectedProduct={setSelectedProduct}
          />
        )}
        {currentPage === 'products' && (
          <ServicesProducts 
            initialTab="products" 
            preSelectedProduct={selectedProduct}
            setPage={setCurrentPage} 
            setSelectedProduct={setSelectedProduct}
          />
        )}
        {currentPage === 'planners' && <GoalPlanners setPage={setCurrentPage} />}
        {currentPage === 'knowledge' && <Knowledge />}
        {currentPage === 'careers' && <Careers />}
        {currentPage === 'contact' && <Contact />}
      </main>

      {/* 4. DEMO DASHBOARD MODAL */}
      {showDemoDashboard && (
        <DemoDashboard 
          onClose={() => setShowDemoDashboard(false)}
          onBookCall={() => {
            setShowDemoDashboard(false);
            setCurrentPage('contact');
          }}
        />
      )}

      {/* 5. GLOBAL FOOTER */}
      <footer className="bg-gradient-to-b from-[#0A192F] to-[#050D1A] text-slate-300 border-t border-[#D4AF37]/30 pt-16 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(212,175,55,0.06),transparent_40%)]"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-12">
          
          {/* Main Footer Directory Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Column 1: Brand & Apps */}
            <div className="lg:col-span-4 space-y-4">
              <Logo variant="light" layout="horizontal" />
              <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
                Crest Point Finance is an independent private wealth advisory and SEBI registered mutual fund distributor. We help families preserve, protect, and compound capital across generations.
              </p>
              
              <div className="flex flex-wrap gap-2 pt-2">
                <a 
                  href="https://play.google.com/store" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-3.5 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl flex items-center gap-2 transition-colors text-[10px]"
                >
                  <div className="text-left leading-tight">
                    <span className="text-slate-500 block text-[8px] uppercase">Get on</span>
                    <span className="font-semibold text-white block">Google Play</span>
                  </div>
                </a>
                <a 
                  href="https://apps.apple.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-3.5 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl flex items-center gap-2 transition-colors text-[10px]"
                >
                  <div className="text-left leading-tight">
                    <span className="text-slate-500 block text-[8px] uppercase">Download on</span>
                    <span className="font-semibold text-white block">App Store</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Column 2: Sitemap Links */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-bold text-white text-xs uppercase tracking-wider">Useful Navigations</h4>
              <ul className="space-y-2 text-xs text-slate-400 font-semibold">
                <li><button onClick={() => handleNavClick('about')} className="hover:text-[#D4AF37] transition-colors">About Us & Pedigree</button></li>
                <li><button onClick={() => handleNavClick('services')} className="hover:text-[#D4AF37] transition-colors">Advisory Services</button></li>
                <li><button onClick={() => handleNavClick('products')} className="hover:text-[#D4AF37] transition-colors">Regulated Vehicles (PMS/AIF)</button></li>
                <li><button onClick={() => handleNavClick('planners')} className="hover:text-[#D4AF37] transition-colors">Goal & SIP Planners</button></li>
                <li><button onClick={() => handleNavClick('knowledge')} className="hover:text-[#D4AF37] transition-colors">Knowledge Hub & Whitepapers</button></li>
                <li><button onClick={() => handleNavClick('careers')} className="hover:text-[#D4AF37] transition-colors">Careers & Hiring</button></li>
                <li><button onClick={() => setShowDemoDashboard(true)} className="text-[#D4AF37] hover:underline">Interactive Demo Portal</button></li>
              </ul>
            </div>

            {/* Column 3: Contact offices */}
            <div className="lg:col-span-5 space-y-4">
              <h4 className="font-bold text-white text-xs uppercase tracking-wider">City Desks Directory</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <p className="font-bold text-white">Pune (HQ Desk)</p>
                  <p className="text-slate-400 text-[11px]">Pinnacle Tower, Shivajinagar</p>
                  <p className="text-[#D4AF37] font-semibold">+91 77210 11555</p>
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-white">Mumbai Wealth Desk</p>
                  <p className="text-slate-400 text-[11px]">Maker Chambers V, Nariman Point</p>
                  <p className="text-[#D4AF37] font-semibold">+91 77210 11556</p>
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-white">Delhi Center</p>
                  <p className="text-slate-400 text-[11px]">Eros Corporate Tower, Nehru Place</p>
                  <p className="text-[#D4AF37] font-semibold">+91 77210 11557</p>
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-white">Bhopal Operations</p>
                  <p className="text-slate-400 text-[11px]">327 Rachna Nagar, Bhopal</p>
                  <p className="text-[#D4AF37] font-semibold">+91 77210 11558</p>
                </div>
              </div>

              {/* Newsletter subscribe */}
              <div className="pt-2">
                <p className="text-xs font-bold text-slate-300 mb-1.5">Subscribe to Monthly CIO Market Outlook</p>
                {newsletterSuccess ? (
                  <p className="text-xs text-[#10B981] font-semibold">✓ Thank you for subscribing to our research digest.</p>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                    <input 
                      type="email" 
                      required
                      placeholder="Enter business email..." 
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-[#D4AF37] flex-grow"
                    />
                    <button type="submit" className="btn-primary-gold px-3.5 py-2 text-xs font-bold">
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>

          {/* Regulatory Compliance & Disclosures */}
          <div className="border-t border-slate-800 pt-8 text-[11px] text-slate-400 space-y-4 text-justify leading-relaxed">
            <p>
              Disclaimer: Crest Point Finance operates as an AMFI-registered Mutual Fund Distributor (ARN-123456) and fee-based Investment Advisory desk (SEBI Registration No. INA000012345). Mutual fund investments are subject to market risks. Please read all scheme-related instructions, risk disclosures, and transaction terms carefully before investing. Historical returns do not guarantee future performances.
            </p>
            <div className="flex flex-wrap justify-between items-center gap-4 text-xs font-semibold text-slate-400">
              <p>© {new Date().getFullYear()} Crest Point Finance. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
                <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#D4AF37] transition-colors">Terms of Services</a>
                <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#D4AF37] transition-colors">Regulatory Disclosures</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* 6. FLOATING WHATSAPP CHAT WIDGET */}
      <div className="fixed bottom-6 right-6 z-50">
        {showWhatsappWindow ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden w-[330px] animate-fade-in-up text-left">
            <div className="bg-[#075E54] text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1">
                  <LogoIcon variant="dark" className="w-full h-full" />
                </div>
                <div>
                  <h4 className="font-bold text-xs">Crest Point Wealth Advisor</h4>
                  <p className="text-[10px] text-green-300">Online • Replies in &lt; 5 mins</p>
                </div>
              </div>
              <button onClick={() => setShowWhatsappWindow(false)} className="text-white hover:text-red-200 p-1">
                <X size={16} />
              </button>
            </div>
            
            <div className="p-4 bg-[#ECE5DD] min-h-[160px] flex flex-col justify-end text-xs space-y-2.5">
              <div className="bg-white p-3 rounded-2xl rounded-bl-xs max-w-[90%] self-start shadow-sm leading-normal text-slate-800">
                Hello! Welcome to Crest Point Finance. How can our wealth desk assist you today?
              </div>
              
              {/* Quick Prompts */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Calculate SIP', 'Explore PMS', 'Book Consultation'].map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => setChatMessage(`I want to inquire about: ${chip}`)}
                    className="text-[10px] bg-white/90 hover:bg-white text-slate-700 px-2 py-1 rounded-full border border-slate-300 font-medium transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
              <input 
                type="text" 
                placeholder="Type query details..." 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="flex-grow px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-[#075E54] text-xs"
              />
              <a 
                href={`https://wa.me/917721011555?text=${encodeURIComponent(chatMessage || 'Hello, I want to inquire about Crest Point Finance wealth advisory services.')}`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-md flex-shrink-0"
              >
                <MessageSquare size={16} />
              </a>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setShowWhatsappWindow(true)}
            className="w-14 h-14 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
            aria-label="WhatsApp Assistance"
          >
            <MessageSquare size={24} />
          </button>
        )}
      </div>

      {/* 7. FLOATING SCROLL-TO-TOP BUTTON */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 right-7 z-40 w-11 h-11 rounded-full bg-[#0A192F] hover:bg-[#162C4E] text-[#D4AF37] border border-[#D4AF37]/40 shadow-xl flex items-center justify-center transition-all hover:-translate-y-1"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {/* 8. CLIENT LOGIN MODAL */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-[#0A192F]/80 z-50 flex items-center justify-center p-4 backdrop-blur-md text-left animate-fade-in-up">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 w-full max-w-sm relative">
            <button 
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
            >
              <X size={18} />
            </button>
            
            {loginSuccess ? (
              <div className="py-8 text-center space-y-4 animate-fade-in-up">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-[#10B981] mx-auto border border-emerald-200">
                  <Check size={28} strokeWidth={2.5} />
                </div>
                <h4 className="font-bold text-[#0A192F] text-lg">Login Verified!</h4>
                <p className="text-xs text-slate-500">Opening your consolidated client portal...</p>
              </div>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <Logo variant="dark" layout="horizontal" className="mb-2" />
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[#0A192F]">Client Portal Login</h3>
                  <p className="text-xs text-slate-400">Access your consolidated portfolio valuations.</p>
                </div>

                {loginError && (
                  <div className="p-2.5 bg-red-50 border border-red-200 text-xs text-red-700 rounded-xl flex items-center gap-2">
                    <ShieldAlert size={14} className="flex-shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Client Code / User ID</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. CP-8890"
                    value={loginCreds.username}
                    onChange={(e) => setLoginCreds(prev => ({ ...prev, username: e.target.value }))}
                    className="input-lux text-xs font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Password</label>
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    value={loginCreds.password}
                    onChange={(e) => setLoginCreds(prev => ({ ...prev, password: e.target.value }))}
                    className="input-lux text-xs"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full btn-primary-gold py-3 text-xs font-bold"
                >
                  Verify Credentials & Enter
                </button>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setShowLoginModal(false);
                      setShowDemoDashboard(true);
                    }}
                    className="text-xs text-[#D4AF37] font-bold hover:underline"
                  >
                    Don't have credentials? Try Demo Portal
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 9. SIGNUP ONBOARDING MODAL */}
      {showSignupModal && (
        <div className="fixed inset-0 bg-[#0A192F]/80 z-50 flex items-center justify-center p-4 backdrop-blur-md text-left animate-fade-in-up">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 w-full max-w-sm relative">
            <button 
              onClick={() => setShowSignupModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
            >
              <X size={18} />
            </button>
            
            {signupSuccess ? (
              <div className="py-8 text-center space-y-4 animate-fade-in-up">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-[#10B981] mx-auto border border-emerald-200">
                  <Check size={28} strokeWidth={2.5} />
                </div>
                <h4 className="font-bold text-[#0A192F] text-lg">Onboarding Initiated!</h4>
                <p className="text-xs text-slate-500 leading-relaxed max-w-[240px] mx-auto">
                  Our KYC team has logged your query. We will contact you shortly to complete verification.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSignupSubmit} className="space-y-4">
                <Logo variant="dark" layout="horizontal" className="mb-2" />
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[#0A192F]">Investor Paperless Sign-Up</h3>
                  <p className="text-xs text-slate-400">Open a paperless mutual fund & wealth account.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Full Name *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Karthi"
                    value={signupForm.name}
                    onChange={(e) => setSignupForm(prev => ({ ...prev, name: e.target.value }))}
                    className="input-lux text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Email *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. karthi@example.com"
                      value={signupForm.email}
                      onChange={(e) => setSignupForm(prev => ({ ...prev, email: e.target.value }))}
                      className="input-lux text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Phone *</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={signupForm.phone}
                      onChange={(e) => setSignupForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="input-lux text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">PAN Card Number *</label>
                  <input 
                    type="text" 
                    required
                    maxLength="10"
                    placeholder="e.g. ABCDE1234F"
                    value={signupForm.pan}
                    onChange={(e) => setSignupForm(prev => ({ ...prev, pan: e.target.value.toUpperCase() }))}
                    className="input-lux text-xs font-mono tracking-wider"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full btn-primary-gold py-3 text-xs font-bold"
                >
                  Verify PAN & Register
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
