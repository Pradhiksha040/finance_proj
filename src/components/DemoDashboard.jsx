import React, { useState } from 'react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldCheck, 
  PieChart as PieIcon, 
  Layers, 
  Calendar, 
  FileText, 
  Download, 
  RefreshCw, 
  UserCheck, 
  X, 
  ChevronRight, 
  SlidersHorizontal,
  Wallet,
  Sparkles,
  Award
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function DemoDashboard({ onClose, onBookCall }) {
  const [selectedFolio, setSelectedFolio] = useState('family');
  const [timeframe, setTimeframe] = useState('1Y');

  const folios = {
    family: {
      name: "Sharma Family Consolidated Wealth",
      accountNo: "CP-W-8890214",
      totalValue: 14850000,
      invested: 10500000,
      totalGains: 4350000,
      xirr: 18.6,
      todayChange: +42500,
      todayPercent: +0.29
    },
    individual: {
      name: "Rajesh Sharma (Retirement Corpus)",
      accountNo: "CP-R-4421098",
      totalValue: 8620000,
      invested: 6200000,
      totalGains: 2420000,
      xirr: 16.4,
      todayChange: +21400,
      todayPercent: +0.25
    },
    trust: {
      name: "Sharma Family Dynasty Trust (AIF Mandate)",
      accountNo: "CP-T-1109345",
      totalValue: 22500000,
      invested: 18000000,
      totalGains: 4500000,
      xirr: 21.2,
      todayChange: +88000,
      todayPercent: +0.39
    }
  };

  const currentFolio = folios[selectedFolio];

  const historicalGrowth = [
    { month: 'Apr 25', value: 10500000, benchmark: 10500000 },
    { month: 'Jun 25', value: 11200000, benchmark: 10900000 },
    { month: 'Aug 25', value: 11950000, benchmark: 11400000 },
    { month: 'Oct 25', value: 12600000, benchmark: 11800000 },
    { month: 'Dec 25', value: 13450000, benchmark: 12350000 },
    { month: 'Feb 26', value: 14100000, benchmark: 12900000 },
    { month: 'Apr 26', value: 14850000, benchmark: 13400000 }
  ];

  const assetAllocationData = [
    { name: 'Direct FlexiCap & MidCap MFs', value: 45, amount: '₹66.82 L', color: '#0A192F' },
    { name: 'Discretionary PMS Alpha Mandate', value: 25, amount: '₹37.12 L', color: '#D4AF37' },
    { name: 'Sovereign Gold Bonds (SGB)', value: 12, amount: '₹17.82 L', color: '#F59E0B' },
    { name: 'Private Credit / Category II AIF', value: 10, amount: '₹14.85 L', color: '#10B981' },
    { name: 'Target Maturity Debt / Arbitrage', value: 8, amount: '₹11.88 L', color: '#64748B' }
  ];

  const holdings = [
    { scheme: "Parag Parikh Flexi Cap Direct Plan", category: "Multi Cap Equity", invested: "₹24,00,000", current: "₹36,40,000", returns: "+51.6%", cagr: "19.4%" },
    { scheme: "ICICI Prudential Bluechip Direct", category: "Large Cap", invested: "₹18,00,000", current: "₹24,90,000", returns: "+38.3%", cagr: "15.8%" },
    { scheme: "Crest Alpha Leaders PMS Portfolio", category: "Discretionary PMS", invested: "₹30,00,000", current: "₹42,10,000", returns: "+40.3%", cagr: "22.5%" },
    { scheme: "RBI Sovereign Gold Bond 2029 Tranche", category: "Sovereign Gold", invested: "₹12,00,000", current: "₹17,82,000", returns: "+48.5%", cagr: "13.2%" },
    { scheme: "HDFC Corporate Bond Fund Direct Growth", category: "High Quality Debt", invested: "₹10,00,000", current: "₹11,88,000", returns: "+18.8%", cagr: "7.8%" }
  ];

  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A192F]/80 backdrop-blur-md overflow-y-auto flex items-center justify-center p-3 sm:p-6 animate-fade-in-up">
      <div className="bg-[#F8FAFC] border border-slate-300 w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Top Header Bar */}
        <div className="bg-[#0A192F] text-white px-6 py-4 flex items-center justify-between border-b border-[#D4AF37]/30 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#B89228] flex items-center justify-center text-[#0A192F] font-bold">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm sm:text-base text-white tracking-wide">Crest Point Wealth Client Portal</h3>
                <span className="bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  LIVE SIMULATION
                </span>
              </div>
              <p className="text-slate-400 text-xs hidden sm:block">Unified Multi-Asset Family Office Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={onBookCall}
              className="px-3.5 py-1.5 bg-[#D4AF37] hover:bg-[#BF9B27] text-[#0A192F] text-xs font-bold rounded-lg transition-all shadow-sm hidden md:flex items-center gap-1.5"
            >
              <UserCheck size={14} /> Open Real Account
            </button>
            <button 
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-grow">
          
          {/* Folio Selector & Profile Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#0A192F] text-[#D4AF37] font-bold flex items-center justify-center text-lg border-2 border-[#D4AF37]">
                RS
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">{currentFolio.name}</h4>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
                    {currentFolio.accountNo}
                  </span>
                </div>
                <p className="text-xs text-slate-500">Dedicated Wealth Manager: <span className="font-semibold text-[#0A192F]">Anil J. Joshi (CFP)</span></p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Switch Portfolio:</span>
              <select 
                value={selectedFolio}
                onChange={(e) => setSelectedFolio(e.target.value)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="family">Sharma Family Consolidated</option>
                <option value="individual">Retirement Corpus (Individual)</option>
                <option value="trust">Family Dynasty Trust (AIF)</option>
              </select>
            </div>
          </div>

          {/* Metric KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-[#0A192F] to-[#162C4E] text-white p-5 rounded-2xl border border-[#D4AF37]/20 shadow-md">
              <div className="flex justify-between items-start">
                <span className="text-xs text-slate-300 font-medium">Net Portfolio Value</span>
                <span className="p-1.5 bg-white/10 rounded-lg text-[#D4AF37]"><Wallet size={16} /></span>
              </div>
              <p className="text-2xl font-black mt-2 text-white">{formatINR(currentFolio.totalValue)}</p>
              <div className="flex items-center gap-1.5 text-xs text-[#10B981] mt-2 font-semibold">
                <ArrowUpRight size={14} /> +{currentFolio.todayPercent}% today ({formatINR(currentFolio.todayChange)})
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start">
                <span className="text-xs text-slate-500 font-medium">Total Capital Invested</span>
                <span className="p-1.5 bg-slate-100 rounded-lg text-slate-700"><Layers size={16} /></span>
              </div>
              <p className="text-2xl font-black mt-2 text-slate-900">{formatINR(currentFolio.invested)}</p>
              <p className="text-xs text-slate-500 mt-2">Active SIPs: <span className="font-semibold text-slate-800">₹1,25,000 / mo</span></p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start">
                <span className="text-xs text-slate-500 font-medium">Total Capital Gains</span>
                <span className="p-1.5 bg-emerald-50 rounded-lg text-[#10B981]"><TrendingUp size={16} /></span>
              </div>
              <p className="text-2xl font-black mt-2 text-[#10B981]">+{formatINR(currentFolio.totalGains)}</p>
              <p className="text-xs text-slate-500 mt-2">Absolute Gain: <span className="font-semibold text-[#10B981]">+41.4%</span></p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start">
                <span className="text-xs text-slate-500 font-medium">Portfolio XIRR (Annualized)</span>
                <span className="p-1.5 bg-[#FEF9E7] rounded-lg text-[#D4AF37]"><Award size={16} /></span>
              </div>
              <p className="text-2xl font-black mt-2 text-[#0A192F]">{currentFolio.xirr}% <span className="text-xs font-normal text-slate-500">p.a.</span></p>
              <p className="text-xs text-[#10B981] font-semibold mt-2">Benchmark Alpha: +4.8% vs Nifty 50</p>
            </div>
          </div>

          {/* Charts Row: Performance Trend & Asset Allocation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Historical Alpha vs Benchmark Area Chart */}
            <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">Portfolio Wealth Trajectory vs Benchmark</h4>
                  <p className="text-xs text-slate-500">Outperformance against Nifty 50 TRI Index</p>
                </div>
                <div className="flex gap-1 bg-slate-100 p-1 rounded-lg text-xs font-semibold text-slate-600">
                  {['6M', '1Y', '3Y', 'ALL'].map((tf) => (
                    <button 
                      key={tf}
                      onClick={() => setTimeframe(tf)}
                      className={`px-2.5 py-1 rounded-md transition-all ${timeframe === tf ? 'bg-[#0A192F] text-white shadow-xs' : 'hover:text-[#0A192F]'}`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={historicalGrowth} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="benchGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#64748B" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#64748B" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis 
                      tick={{ fontSize: 10, fill: '#64748B' }} 
                      tickFormatter={(val) => `₹${(val / 100000).toFixed(0)}L`}
                      domain={['dataMin - 1000000', 'dataMax + 1000000']}
                    />
                    <Tooltip 
                      formatter={(val) => [formatINR(val), '']}
                      contentStyle={{ backgroundColor: '#0A192F', border: '1px solid #D4AF37', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="value" name="Crest Point Portfolio" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#portfolioGrad)" />
                    <Area type="monotone" dataKey="benchmark" name="Nifty 50 TRI" stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4 4" fillOpacity={1} fill="url(#benchGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Asset Allocation Donut */}
            <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <h4 className="font-bold text-slate-800 text-sm sm:text-base">Asset Allocation Mix</h4>
                <p className="text-xs text-slate-500">Multiclass Risk Diversification</p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-36 h-36 relative flex-shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={assetAllocationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={36}
                        outerRadius={58}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {assetAllocationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-1.5 w-full text-xs">
                  {assetAllocationData.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-1 rounded hover:bg-slate-50">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                        <span className="text-slate-700 font-medium text-[11px] truncate max-w-[140px]">{item.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-slate-900">{item.value}%</span>
                        <span className="text-[10px] text-slate-400 block">{item.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Holdings Table Preview */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-bold text-slate-800 text-sm sm:text-base">Top Holdings & Fund Allocation</h4>
                <p className="text-xs text-slate-500">Live valuations with consolidated capital gains</p>
              </div>
              <button 
                onClick={() => alert("In your real Crest Point Finance account, you can download tax statements and CAS sheets in 1-click.")}
                className="px-3 py-1.5 border border-slate-300 hover:border-slate-400 rounded-lg text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition-colors"
              >
                <Download size={13} /> Export CAS Report
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50">
                    <th className="p-3">Asset / Scheme Name</th>
                    <th className="p-3">Asset Class</th>
                    <th className="p-3 text-right">Invested Value</th>
                    <th className="p-3 text-right">Current Value</th>
                    <th className="p-3 text-right">Total Gain</th>
                    <th className="p-3 text-right">CAGR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {holdings.map((h, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3 font-semibold text-slate-800">{h.scheme}</td>
                      <td className="p-3 text-slate-500">{h.category}</td>
                      <td className="p-3 text-right text-slate-600 font-mono">{h.invested}</td>
                      <td className="p-3 text-right font-bold text-slate-900 font-mono">{h.current}</td>
                      <td className="p-3 text-right font-bold text-[#10B981] font-mono">{h.returns}</td>
                      <td className="p-3 text-right font-semibold text-[#0A192F] font-mono">{h.cagr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Banner Call to Action */}
          <div className="bg-gradient-to-r from-[#0A192F] via-[#162C4E] to-[#0A192F] text-white p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-bold text-base text-white">Experience personalized wealth management like this.</h4>
              <p className="text-xs text-slate-300">Schedule an onboarding session with our certified advisors to consolidate your family assets.</p>
            </div>
            <button 
              onClick={onBookCall}
              className="px-6 py-3 bg-[#D4AF37] hover:bg-[#BF9B27] text-[#0A192F] text-xs font-bold rounded-xl shadow-lg transition-all whitespace-nowrap flex items-center gap-2 flex-shrink-0"
            >
              Book Complimentary Review <ChevronRight size={14} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
