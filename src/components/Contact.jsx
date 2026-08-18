import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  Check,
  ShieldAlert,
  Sparkles,
  Calendar,
  Building,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Pune (HQ)',
    preferredTime: 'Morning (10 AM - 1 PM)',
    portfolioSize: '₹50L - ₹2 Cr',
    message: ''
  });
  
  const [selectedOffice, setSelectedOffice] = useState('pune');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const offices = {
    pune: {
      name: "Pune (Headquarters)",
      address: "Crest Point Finance, 4th Floor, Pinnacle Corporate Tower, Shivajinagar, Pune - 411005",
      phone: "+91 77210 11555",
      email: "pune@crestpointfinance.in",
      hours: "Mon - Sat: 9:00 AM - 8:00 PM",
      status: "Open Now",
      mapQuery: "Shivajinagar, Pune"
    },
    mumbai: {
      name: "Mumbai Wealth Desk",
      address: "201, Maker Chambers V, Nariman Point, Mumbai - 400021",
      phone: "+91 77210 11556",
      email: "mumbai@crestpointfinance.in",
      hours: "Mon - Fri: 9:00 AM - 6:30 PM",
      status: "Open Now",
      mapQuery: "Maker Chambers V, Nariman Point, Mumbai"
    },
    delhi: {
      name: "Delhi Advisory Desk",
      address: "Level 12, Eros Corporate Tower, Nehru Place, New Delhi - 110019",
      phone: "+91 77210 11557",
      email: "delhi@crestpointfinance.in",
      hours: "Mon - Fri: 9:00 AM - 6:30 PM",
      status: "Open Now",
      mapQuery: "Eros Corporate Tower, Nehru Place, New Delhi"
    },
    bhopal: {
      name: "Bhopal Operations Center",
      address: "Crest Point Finance, 327 Rachna Nagar, Bhopal - 462023",
      phone: "+91 77210 11558",
      email: "bhopal@crestpointfinance.in",
      hours: "Mon - Sat: 9:00 AM - 9:00 PM",
      status: "Open Now",
      mapQuery: "Rachna Nagar, Bhopal"
    }
  };

  const currentOffice = offices[selectedOffice];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        city: 'Pune (HQ)',
        preferredTime: 'Morning (10 AM - 1 PM)',
        portfolioSize: '₹50L - ₹2 Cr',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-16 animate-fade-in-up">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0A192F] text-[#D4AF37] border border-[#D4AF37]/30 rounded-full text-xs font-bold uppercase tracking-wider">
          <Phone size={14} /> ADVISORY DESK DIRECTORY
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#0A192F] tracking-tight">
          Connect With Our Wealth Advisory Desks
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Schedule a private 1-on-1 portfolio review with a senior CFP advisor or visit one of our corporate wealth centers across India.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Office Center Explorer */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">OFFICE LOCATIONS</span>
            <h2 className="text-2xl font-serif font-black text-[#0A192F]">Pan-India Presence</h2>
            <p className="text-slate-500 text-xs sm:text-sm">Select a city to view direct coordinates and working hours.</p>
          </div>

          {/* City Selection Buttons */}
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(offices).map((key) => {
              const off = offices[key];
              const isSelected = selectedOffice === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedOffice(key)}
                  className={`p-3.5 rounded-2xl text-left border transition-all ${
                    isSelected
                      ? 'bg-[#0A192F] text-white border-[#0A192F] shadow-md'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className={`text-[10px] font-bold uppercase block ${isSelected ? 'text-[#D4AF37]' : 'text-slate-400'}`}>
                    {key.toUpperCase()}
                  </span>
                  <span className="text-xs font-bold block mt-0.5">{off.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Office Details Card */}
          <div className="card-premium p-6 sm:p-8 space-y-6 bg-gradient-to-br from-white to-slate-50">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <h3 className="font-bold text-base text-[#0A192F]">{currentOffice.name}</h3>
              <span className="px-2.5 py-1 bg-emerald-50 text-[#10B981] border border-emerald-200 rounded-full text-[10px] font-bold">
                ● {currentOffice.status}
              </span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3 text-slate-600">
                <MapPin size={18} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span>{currentOffice.address}</span>
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <Phone size={18} className="text-[#D4AF37] flex-shrink-0" />
                <a href={`tel:${currentOffice.phone}`} className="font-bold text-[#0A192F] hover:text-[#D4AF37]">
                  {currentOffice.phone}
                </a>
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <Mail size={18} className="text-[#D4AF37] flex-shrink-0" />
                <a href={`mailto:${currentOffice.email}`} className="text-slate-700 hover:underline">
                  {currentOffice.email}
                </a>
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <Clock size={18} className="text-[#D4AF37] flex-shrink-0" />
                <span>{currentOffice.hours}</span>
              </div>
            </div>

            <div className="pt-2">
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentOffice.address)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-slate-100 hover:bg-[#0A192F] hover:text-white rounded-xl text-xs font-bold text-slate-800 transition-all flex items-center justify-center gap-2"
              >
                <ExternalLink size={14} /> Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Direct Consultation Booking Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">DIRECT SCHEDULING</span>
            <h3 className="font-serif font-bold text-2xl text-[#0A192F]">Book Private Wealth Consultation</h3>
            <p className="text-xs text-slate-400">Share your requirements and our certified wealth planners will connect with you.</p>
          </div>

          {isSubmitted ? (
            <div className="py-12 text-center space-y-4 animate-fade-in-up">
              <div className="w-16 h-16 bg-emerald-50 text-[#10B981] rounded-full flex items-center justify-center mx-auto border-2 border-[#10B981]">
                <Check size={32} strokeWidth={2.5} />
              </div>
              <h4 className="font-bold text-xl text-[#0A192F]">Consultation Booked!</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Thank you. A senior wealth advisor has been assigned to your query and will contact you at your preferred time window.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-6 py-2.5 bg-[#0A192F] text-white rounded-xl text-xs font-bold"
              >
                Book Another Session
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
                  name="name"
                  required
                  placeholder="e.g. Karthi"
                  value={formData.name}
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
                  <label className="text-xs font-bold text-slate-700">Nearest Advisory Desk</label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="input-lux text-xs"
                  >
                    <option value="Pune (HQ)">Pune Headquarters Desk</option>
                    <option value="Mumbai Desk">Mumbai Nariman Point</option>
                    <option value="Delhi Desk">New Delhi Nehru Place</option>
                    <option value="Bhopal Desk">Bhopal Operations Desk</option>
                    <option value="Virtual Zoom / Phone">Virtual Video Session</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Preferred Time Slot</label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    className="input-lux text-xs"
                  >
                    <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
                    <option value="Afternoon (1 PM - 4 PM)">Afternoon (1 PM - 4 PM)</option>
                    <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                    <option value="Weekend Special">Saturday Advisory Window</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Investable Liquid Capital Bracket</label>
                <select
                  name="portfolioSize"
                  value={formData.portfolioSize}
                  onChange={handleInputChange}
                  className="input-lux text-xs"
                >
                  <option value="₹10L - ₹25L">₹10 Lakhs - ₹25 Lakhs (SIP Focus)</option>
                  <option value="₹25L - ₹50L">₹25 Lakhs - ₹50 Lakhs (Retirement Focus)</option>
                  <option value="₹50L - ₹2 Cr">₹50 Lakhs - ₹2 Crores (PMS Mandate)</option>
                  <option value="₹2 Cr - ₹10 Cr">₹2 Crores - ₹10 Crores (AIF / Family Office)</option>
                  <option value="₹10 Cr+">₹10 Crores+ (Ultra HNI Bespoke)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Portfolio Notes or Questions (Optional)</label>
                <textarea 
                  name="message"
                  rows="3"
                  placeholder="e.g. Looking to consolidate 6 mutual fund folios and evaluate PMS strategies..."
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
                {isSubmitting ? 'Scheduling Session...' : 'Confirm Consultation Booking'}
              </button>

            </form>
          )}

        </div>

      </div>

    </div>
  );
}
