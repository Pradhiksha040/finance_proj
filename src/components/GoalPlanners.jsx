import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  HelpCircle, 
  ChevronRight, 
  TrendingUp, 
  ArrowRight,
  Info,
  Calendar,
  Layers,
  Sparkles,
  PieChart as PieIcon,
  CheckCircle2,
  Copy,
  Download,
  Share2,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle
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

export default function GoalPlanners({ setPage }) {
  const [activeCalculator, setActiveCalculator] = useState('sip');
  const [copied, setCopied] = useState(false);

  // 1. SIP Calculator State
  const [sipMonthly, setSipMonthly] = useState(25000);
  const [sipYears, setSipYears] = useState(15);
  const [sipRate, setSipRate] = useState(13);
  const [sipStepUp, setSipStepUp] = useState(10); // % annual increase

  // 2. Retirement Planner State
  const [currentAge, setCurrentAge] = useState(32);
  const [retirementAge, setRetirementAge] = useState(58);
  const [monthlyExpense, setMonthlyExpense] = useState(75000);
  const [inflationRate, setInflationRate] = useState(6.5);
  const [retirementReturns, setRetirementReturns] = useState(12);

  // 3. Child Education State
  const [currentCost, setCurrentCost] = useState(2500000);
  const [yearsToTarget, setYearsToTarget] = useState(12);
  const [eduRate, setEduRate] = useState(13);
  const [eduInflation, setEduInflation] = useState(8.5);

  // 4. SWP (Systematic Withdrawal Plan) State
  const [swpInitial, setSwpInitial] = useState(10000000); // 1 Cr
  const [swpMonthlyWithdrawal, setSwpMonthlyWithdrawal] = useState(60000);
  const [swpRate, setSwpRate] = useState(9);
  const [swpYears, setSwpYears] = useState(20);

  // 5. Lumpsum vs SIP State
  const [lumpsumAmount, setLumpsumAmount] = useState(1000000);
  const [compareYears, setCompareYears] = useState(10);
  const [compareRate, setCompareRate] = useState(13);

  // Currency Formatter
  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Math.round(val || 0));
  };

  // 1. SIP Calculations (with Step-Up logic)
  const sipResults = useMemo(() => {
    let currentMonthly = sipMonthly;
    let cumulativeInvested = 0;
    let currentBalance = 0;
    const monthlyRate = (sipRate / 100) / 12;
    const chartData = [];

    for (let y = 1; y <= sipYears; y++) {
      for (let m = 1; m <= 12; m++) {
        cumulativeInvested += currentMonthly;
        currentBalance = (currentBalance + currentMonthly) * (1 + monthlyRate);
      }
      chartData.push({
        year: `Yr ${y}`,
        Invested: Math.round(cumulativeInvested),
        Wealth: Math.round(Math.max(0, currentBalance - cumulativeInvested)),
        Total: Math.round(currentBalance)
      });
      // Apply annual step-up
      currentMonthly = currentMonthly * (1 + sipStepUp / 100);
    }

    const totalInvested = Math.round(cumulativeInvested);
    const futureValue = Math.round(currentBalance);
    const wealthGained = Math.round(Math.max(0, futureValue - totalInvested));

    return { totalInvested, futureValue, wealthGained, chartData };
  }, [sipMonthly, sipYears, sipRate, sipStepUp]);

  // 2. Retirement Calculations
  const retirementResults = useMemo(() => {
    const yearsToRetire = Math.max(1, retirementAge - currentAge);
    // Inflated Monthly Expense at retirement: Future cost = current cost * (1 + inflation)^years
    const inflatedMonthlyExpense = Math.round(
      monthlyExpense * Math.pow(1 + inflationRate / 100, yearsToRetire)
    );
    
    // Retirement Corpus needed = Annual expense at retirement * 25 (4% Safe Withdrawal Rule)
    const annualExpense = inflatedMonthlyExpense * 12;
    const corpusNeeded = Math.round(annualExpense * 25);

    // Required Monthly Saving to reach corpus
    const n = yearsToRetire * 12;
    const r = (retirementReturns / 100) / 12;
    const monthlySavingRequired = Math.round(
      corpusNeeded / ((((Math.pow(1 + r, n) - 1) / r) * (1 + r)) || 1)
    );

    const chartData = [];
    for (let y = 1; y <= yearsToRetire; y += Math.max(1, Math.round(yearsToRetire / 10))) {
      const months = y * 12;
      const balance = Math.round(
        monthlySavingRequired * (((Math.pow(1 + r, months) - 1) / r) * (1 + r))
      );
      chartData.push({
        year: `Age ${currentAge + y}`,
        "Target Corpus": corpusNeeded,
        "Projected Wealth": balance
      });
    }

    return { inflatedMonthlyExpense, corpusNeeded, monthlySavingRequired, chartData, yearsToRetire };
  }, [currentAge, retirementAge, monthlyExpense, inflationRate, retirementReturns]);

  // 3. Child Education Calculations
  const educationResults = useMemo(() => {
    const futureCost = Math.round(
      currentCost * Math.pow(1 + eduInflation / 100, yearsToTarget)
    );

    const n = yearsToTarget * 12;
    const r = (eduRate / 100) / 12;
    const monthlySipNeeded = Math.round(
      futureCost / ((((Math.pow(1 + r, n) - 1) / r) * (1 + r)) || 1)
    );

    const chartData = [];
    for (let y = 1; y <= yearsToTarget; y++) {
      const months = y * 12;
      const balance = Math.round(
        monthlySipNeeded * (((Math.pow(1 + r, months) - 1) / r) * (1 + r))
      );
      chartData.push({
        year: `Yr ${y}`,
        "Target Cost": futureCost,
        "Accumulated Fund": balance
      });
    }

    return { futureCost, monthlySipNeeded, chartData };
  }, [currentCost, yearsToTarget, eduRate, eduInflation]);

  // 4. SWP Calculations
  const swpResults = useMemo(() => {
    let balance = swpInitial;
    let totalWithdrawn = 0;
    const monthlyReturn = (swpRate / 100) / 12;
    const chartData = [];

    for (let y = 1; y <= swpYears; y++) {
      for (let m = 1; m <= 12; m++) {
        if (balance > 0) {
          balance = (balance - swpMonthlyWithdrawal) * (1 + monthlyReturn);
          totalWithdrawn += swpMonthlyWithdrawal;
        } else {
          balance = 0;
        }
      }
      chartData.push({
        year: `Yr ${y}`,
        "Remaining Balance": Math.round(Math.max(0, balance)),
        "Total Withdrawn": Math.round(totalWithdrawn)
      });
    }

    const annualWithdrawalRate = ((swpMonthlyWithdrawal * 12) / swpInitial) * 100;
    const isSafe = annualWithdrawalRate <= 6.0;

    return {
      totalWithdrawn: Math.round(totalWithdrawn),
      finalBalance: Math.round(Math.max(0, balance)),
      annualWithdrawalRate: annualWithdrawalRate.toFixed(2),
      isSafe,
      chartData
    };
  }, [swpInitial, swpMonthlyWithdrawal, swpRate, swpYears]);

  // 5. Lumpsum vs SIP Comparison Calculations
  const compareResults = useMemo(() => {
    const r = compareRate / 100;
    // Lumpsum FV = P * (1 + r)^t
    const lumpsumFV = Math.round(lumpsumAmount * Math.pow(1 + r, compareYears));
    
    // Equivalent monthly SIP = Lumpsum / (Years * 12)
    const monthlyEquivalent = Math.round(lumpsumAmount / (compareYears * 12));
    const mr = r / 12;
    const n = compareYears * 12;
    const sipFV = Math.round(
      monthlyEquivalent * (((Math.pow(1 + mr, n) - 1) / mr) * (1 + mr))
    );

    const chartData = [];
    for (let y = 1; y <= compareYears; y++) {
      const lump = Math.round(lumpsumAmount * Math.pow(1 + r, y));
      const months = y * 12;
      const sip = Math.round(
        monthlyEquivalent * (((Math.pow(1 + mr, months) - 1) / mr) * (1 + mr))
      );
      chartData.push({
        year: `Yr ${y}`,
        "Lump-sum Strategy": lump,
        "Monthly SIP Strategy": sip
      });
    }

    return { lumpsumFV, sipFV, monthlyEquivalent, chartData };
  }, [lumpsumAmount, compareYears, compareRate]);

  const handleCopySummary = () => {
    let summaryText = "";
    if (activeCalculator === 'sip') {
      summaryText = `Crest Point Finance SIP Plan:\nMonthly SIP: ${formatINR(sipMonthly)}\nStep-Up: ${sipStepUp}%\nHorizon: ${sipYears} Years\nExpected Return: ${sipRate}%\nTotal Invested: ${formatINR(sipResults.totalInvested)}\nProjected Future Wealth: ${formatINR(sipResults.futureValue)}\nWealth Gained: ${formatINR(sipResults.wealthGained)}`;
    } else if (activeCalculator === 'retirement') {
      summaryText = `Crest Point Finance Retirement Plan:\nCurrent Age: ${currentAge} | Retirement Age: ${retirementAge}\nFuture Monthly Expense: ${formatINR(retirementResults.inflatedMonthlyExpense)}\nTarget Retirement Corpus: ${formatINR(retirementResults.corpusNeeded)}\nRequired Monthly SIP: ${formatINR(retirementResults.monthlySavingRequired)}`;
    } else if (activeCalculator === 'education') {
      summaryText = `Crest Point Finance Higher Education Plan:\nCurrent Cost: ${formatINR(currentCost)}\nTarget Cost in ${yearsToTarget} Yrs: ${formatINR(educationResults.futureCost)}\nRequired Monthly SIP: ${formatINR(educationResults.monthlySipNeeded)}`;
    } else if (activeCalculator === 'swp') {
      summaryText = `Crest Point Finance SWP Plan:\nInitial Capital: ${formatINR(swpInitial)}\nMonthly Payout: ${formatINR(swpMonthlyWithdrawal)}\nTotal Withdrawn in ${swpYears} Yrs: ${formatINR(swpResults.totalWithdrawn)}\nRemaining Balance: ${formatINR(swpResults.finalBalance)}`;
    }
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-12 animate-fade-in-up">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0A192F] text-[#D4AF37] border border-[#D4AF37]/30 rounded-full text-xs font-bold uppercase tracking-wider">
          <Sparkles size={14} /> INSTITUTIONAL WEALTH PLANNERS
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#0A192F] tracking-tight">
          Financial Goal Engineering Suite
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Simulate compound growth, retirement cashflows, Ivy League education funding, and systematic withdrawal trajectories with mathematical precision.
        </p>
      </div>

      {/* Calculator Navigation Tabs */}
      <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-slate-200/80 rounded-2xl max-w-4xl mx-auto shadow-inner">
        {[
          { id: 'sip', name: 'SIP & Step-Up Compounding', icon: TrendingUp },
          { id: 'retirement', name: 'Retirement Freedom (FIRE)', icon: ShieldCheck },
          { id: 'education', name: 'Child Higher Education', icon: Calendar },
          { id: 'swp', name: 'SWP Monthly Pension', icon: Layers },
          { id: 'compare', name: 'Lumpsum vs SIP', icon: PieIcon }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCalculator(tab.id)}
              className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                activeCalculator === tab.id
                  ? 'bg-[#0A192F] text-white shadow-md'
                  : 'text-slate-600 hover:text-[#0A192F] hover:bg-white/60'
              }`}
            >
              <Icon size={16} className={activeCalculator === tab.id ? 'text-[#D4AF37]' : ''} />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* CALCULATOR 1: SIP & STEP-UP COMPOUNDER */}
      {activeCalculator === 'sip' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Panel */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-bold text-lg text-[#0A192F]">SIP Parameters</h3>
              <span className="text-xs bg-[#FEF9E7] text-[#D4AF37] border border-[#D4AF37]/30 px-2.5 py-1 rounded-full font-bold">
                Step-Up Enabled
              </span>
            </div>

            {/* Monthly SIP Amount */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Monthly Investment:</span>
                <span className="text-[#0A192F] font-mono text-sm">{formatINR(sipMonthly)}</span>
              </div>
              <input 
                type="range" 
                min="1000" 
                max="500000" 
                step="1000"
                value={sipMonthly}
                onChange={(e) => setSipMonthly(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>₹1,000</span>
                <span>₹2,50,000</span>
                <span>₹5,00,000</span>
              </div>
            </div>

            {/* Annual Step-Up % */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Annual Step-Up Increment (%):</span>
                <span className="text-[#D4AF37] font-mono text-sm">+{sipStepUp}% each year</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="25" 
                step="1"
                value={sipStepUp}
                onChange={(e) => setSipStepUp(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>0% (Flat SIP)</span>
                <span>10% (Standard)</span>
                <span>25% (High Growth)</span>
              </div>
            </div>

            {/* Time Period in Years */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Investment Horizon:</span>
                <span className="text-[#0A192F] font-mono text-sm">{sipYears} Years</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="35" 
                step="1"
                value={sipYears}
                onChange={(e) => setSipYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>1 Yr</span>
                <span>15 Yrs</span>
                <span>35 Yrs</span>
              </div>
            </div>

            {/* Expected Return Rate */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Expected CAGR (% p.a.):</span>
                <span className="text-[#10B981] font-mono text-sm">{sipRate}%</span>
              </div>
              <input 
                type="range" 
                min="6" 
                max="24" 
                step="0.5"
                value={sipRate}
                onChange={(e) => setSipRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>6% (Conservative)</span>
                <span>13% (Equity FlexiCap)</span>
                <span>24% (High Alpha PMS)</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-500 flex items-start gap-2">
              <Info size={16} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
              <span>Step-Up SIP automatically scales your investments each year inline with salary or business profit growth.</span>
            </div>
          </div>

          {/* Results & Interactive Area Chart */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-xs font-medium block">Total Capital Invested</span>
                <span className="text-xl font-black text-slate-900 font-mono mt-1 block">
                  {formatINR(sipResults.totalInvested)}
                </span>
                <span className="text-[10px] text-slate-400">Over {sipYears} years</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-xs font-medium block">Estimated Wealth Gained</span>
                <span className="text-xl font-black text-[#10B981] font-mono mt-1 block">
                  +{formatINR(sipResults.wealthGained)}
                </span>
                <span className="text-[10px] text-[#10B981] font-bold">Pure Compounding Profit</span>
              </div>

              <div className="bg-gradient-to-br from-[#0A192F] to-[#162C4E] text-white p-5 rounded-2xl border border-[#D4AF37]/30 shadow-md">
                <span className="text-slate-300 text-xs font-medium block">Total Future Corpus</span>
                <span className="text-xl sm:text-2xl font-black text-[#D4AF37] font-mono mt-1 block">
                  {formatINR(sipResults.futureValue)}
                </span>
                <span className="text-[10px] text-slate-300">Target Maturity Value</span>
              </div>
            </div>

            {/* Growth Curve Chart */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">Compounding Trajectory Graph</h4>
                  <p className="text-xs text-slate-500">Invested Capital vs Compound Wealth Generated</p>
                </div>
                <button 
                  onClick={handleCopySummary}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <Copy size={13} /> {copied ? 'Copied!' : 'Copy Plan'}
                </button>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sipResults.chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="wealthGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="investedGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0A192F" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#0A192F" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis 
                      tick={{ fontSize: 10, fill: '#64748B' }}
                      tickFormatter={(val) => `₹${(val / 100000).toFixed(0)}L`}
                    />
                    <Tooltip 
                      formatter={(val) => [formatINR(val), '']}
                      contentStyle={{ backgroundColor: '#0A192F', border: '1px solid #D4AF37', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="Total" name="Total Corpus" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#wealthGrad)" />
                    <Area type="monotone" dataKey="Invested" name="Invested Capital" stroke="#0A192F" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#investedGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Advisory Action */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-600 font-medium text-center sm:text-left">
                Want our research desk to curate the top 4 direct mutual funds for this SIP?
              </span>
              <button 
                onClick={() => setPage('contact')}
                className="btn-primary-gold px-4 py-2 text-xs font-bold whitespace-nowrap"
              >
                Schedule Fund Selection Call
              </button>
            </div>

          </div>

        </div>
      )}

      {/* CALCULATOR 2: RETIREMENT FREEDOM PLANNER */}
      {activeCalculator === 'retirement' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <h3 className="font-bold text-lg text-[#0A192F] pb-2 border-b border-slate-100">
              Retirement Profile Parameters
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Current Age</label>
                <input 
                  type="number" 
                  value={currentAge}
                  onChange={(e) => setCurrentAge(Number(e.target.value))}
                  className="input-lux font-mono text-center text-sm font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Target Retirement Age</label>
                <input 
                  type="number" 
                  value={retirementAge}
                  onChange={(e) => setRetirementAge(Number(e.target.value))}
                  className="input-lux font-mono text-center text-sm font-bold"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Current Monthly Lifestyle Expense:</span>
                <span className="text-[#0A192F] font-mono text-sm">{formatINR(monthlyExpense)}</span>
              </div>
              <input 
                type="range" 
                min="20000" 
                max="500000" 
                step="5000"
                value={monthlyExpense}
                onChange={(e) => setMonthlyExpense(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Expected Inflation (% p.a.):</span>
                <span className="text-amber-600 font-mono text-sm">{inflationRate}%</span>
              </div>
              <input 
                type="range" 
                min="4" 
                max="10" 
                step="0.5"
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Pre-Retirement Investment Return:</span>
                <span className="text-[#10B981] font-mono text-sm">{retirementReturns}%</span>
              </div>
              <input 
                type="range" 
                min="8" 
                max="18" 
                step="0.5"
                value={retirementReturns}
                onChange={(e) => setRetirementReturns(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-xs font-medium block">Future Monthly Living Cost</span>
                <span className="text-xl font-black text-slate-900 font-mono mt-1 block">
                  {formatINR(retirementResults.inflatedMonthlyExpense)}
                </span>
                <span className="text-[10px] text-amber-600 font-bold">At Age {retirementAge} (Adjusted for Inflation)</span>
              </div>

              <div className="bg-gradient-to-br from-[#0A192F] to-[#162C4E] text-white p-5 rounded-2xl border border-[#D4AF37]/30 shadow-md">
                <span className="text-slate-300 text-xs font-medium block">Target Retirement Corpus</span>
                <span className="text-xl sm:text-2xl font-black text-[#D4AF37] font-mono mt-1 block">
                  {formatINR(retirementResults.corpusNeeded)}
                </span>
                <span className="text-[10px] text-slate-300">4% Rule Safe Withdrawal Pool</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-xs font-medium block">Required Monthly SIP</span>
                <span className="text-xl font-black text-[#10B981] font-mono mt-1 block">
                  {formatINR(retirementResults.monthlySavingRequired)}
                </span>
                <span className="text-[10px] text-[#10B981] font-bold">For Next {retirementResults.yearsToRetire} Years</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-slate-800 text-sm sm:text-base">Corpus Accumulation vs Target Goal</h4>
                <button onClick={handleCopySummary} className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1">
                  <Copy size={13} /> Copy
                </button>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={retirementResults.chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748B' }} tickFormatter={(val) => `₹${(val / 10000000).toFixed(1)}Cr`} />
                    <Tooltip formatter={(val) => [formatINR(val), '']} contentStyle={{ backgroundColor: '#0A192F', border: '1px solid #D4AF37', borderRadius: '12px', color: '#fff' }} />
                    <Area type="monotone" dataKey="Projected Wealth" stroke="#D4AF37" strokeWidth={3} fill="#D4AF37" fillOpacity={0.2} />
                    <Area type="monotone" dataKey="Target Corpus" stroke="#0A192F" strokeWidth={1.5} strokeDasharray="4 4" fill="transparent" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* CALCULATOR 3: CHILD EDUCATION PLANNER */}
      {activeCalculator === 'education' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <h3 className="font-bold text-lg text-[#0A192F] pb-2 border-b border-slate-100">
              Higher Education Parameters
            </h3>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Current College / University Fee:</span>
                <span className="text-[#0A192F] font-mono text-sm">{formatINR(currentCost)}</span>
              </div>
              <input 
                type="range" 
                min="500000" 
                max="15000000" 
                step="500000"
                value={currentCost}
                onChange={(e) => setCurrentCost(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Years Until Admission:</span>
                <span className="text-[#0A192F] font-mono text-sm">{yearsToTarget} Years</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="20" 
                step="1"
                value={yearsToTarget}
                onChange={(e) => setYearsToTarget(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Higher Education Inflation (% p.a.):</span>
                <span className="text-amber-600 font-mono text-sm">{eduInflation}%</span>
              </div>
              <input 
                type="range" 
                min="6" 
                max="14" 
                step="0.5"
                value={eduInflation}
                onChange={(e) => setEduInflation(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Expected Portfolio Return:</span>
                <span className="text-[#10B981] font-mono text-sm">{eduRate}%</span>
              </div>
              <input 
                type="range" 
                min="8" 
                max="18" 
                step="0.5"
                value={eduRate}
                onChange={(e) => setEduRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-[#0A192F] to-[#162C4E] text-white p-5 rounded-2xl border border-[#D4AF37]/30 shadow-md">
                <span className="text-slate-300 text-xs font-medium block">Future Estimated Course Fee</span>
                <span className="text-2xl font-black text-[#D4AF37] font-mono mt-1 block">
                  {formatINR(educationResults.futureCost)}
                </span>
                <span className="text-[10px] text-slate-300">In {yearsToTarget} Years (at {eduInflation}% inflation)</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-xs font-medium block">Required Monthly SIP</span>
                <span className="text-2xl font-black text-[#10B981] font-mono mt-1 block">
                  {formatINR(educationResults.monthlySipNeeded)}
                </span>
                <span className="text-[10px] text-[#10B981] font-bold">To fully fund child's goal</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
              <h4 className="font-bold text-slate-800 text-sm sm:text-base">Target Fund Accumulation Schedule</h4>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={educationResults.chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748B' }} tickFormatter={(val) => `₹${(val / 100000).toFixed(0)}L`} />
                    <Tooltip formatter={(val) => [formatINR(val), '']} contentStyle={{ backgroundColor: '#0A192F', border: '1px solid #D4AF37', borderRadius: '12px', color: '#fff' }} />
                    <Area type="monotone" dataKey="Accumulated Fund" stroke="#10B981" strokeWidth={3} fill="#10B981" fillOpacity={0.2} />
                    <Area type="monotone" dataKey="Target Cost" stroke="#0A192F" strokeWidth={1.5} strokeDasharray="4 4" fill="transparent" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALCULATOR 4: SWP (SYSTEMATIC WITHDRAWAL PLAN) */}
      {activeCalculator === 'swp' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <h3 className="font-bold text-lg text-[#0A192F] pb-2 border-b border-slate-100">
              SWP Pension Cashflow Inputs
            </h3>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Initial Investment Corpus:</span>
                <span className="text-[#0A192F] font-mono text-sm">{formatINR(swpInitial)}</span>
              </div>
              <input 
                type="range" 
                min="1000000" 
                max="50000000" 
                step="1000000"
                value={swpInitial}
                onChange={(e) => setSwpInitial(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Monthly Payout Needed:</span>
                <span className="text-[#10B981] font-mono text-sm">{formatINR(swpMonthlyWithdrawal)}</span>
              </div>
              <input 
                type="range" 
                min="10000" 
                max="500000" 
                step="5000"
                value={swpMonthlyWithdrawal}
                onChange={(e) => setSwpMonthlyWithdrawal(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Expected Portfolio Return (% p.a.):</span>
                <span className="text-[#D4AF37] font-mono text-sm">{swpRate}%</span>
              </div>
              <input 
                type="range" 
                min="6" 
                max="14" 
                step="0.5"
                value={swpRate}
                onChange={(e) => setSwpRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Withdrawal Duration:</span>
                <span className="text-[#0A192F] font-mono text-sm">{swpYears} Years</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="35" 
                step="1"
                value={swpYears}
                onChange={(e) => setSwpYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-xs font-medium block">Total Payouts Received</span>
                <span className="text-xl font-black text-slate-900 font-mono mt-1 block">
                  {formatINR(swpResults.totalWithdrawn)}
                </span>
                <span className="text-[10px] text-slate-400">Regular Monthly Cashflow</span>
              </div>

              <div className="bg-gradient-to-br from-[#0A192F] to-[#162C4E] text-white p-5 rounded-2xl border border-[#D4AF37]/30 shadow-md">
                <span className="text-slate-300 text-xs font-medium block">Remaining Corpus Balance</span>
                <span className="text-xl sm:text-2xl font-black text-[#D4AF37] font-mono mt-1 block">
                  {formatINR(swpResults.finalBalance)}
                </span>
                <span className="text-[10px] text-slate-300">At End of {swpYears} Years</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-xs font-medium block">Withdrawal Safety Meter</span>
                <span className={`text-lg font-black font-mono mt-1 block ${swpResults.isSafe ? 'text-[#10B981]' : 'text-amber-600'}`}>
                  {swpResults.annualWithdrawalRate}% p.a.
                </span>
                <span className={`text-[10px] font-bold ${swpResults.isSafe ? 'text-[#10B981]' : 'text-amber-600'}`}>
                  {swpResults.isSafe ? '✓ Highly Sustainable' : '⚠️ High Depletion Risk'}
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
              <h4 className="font-bold text-slate-800 text-sm sm:text-base">SWP Balance & Total Payout Trajectory</h4>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={swpResults.chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748B' }} tickFormatter={(val) => `₹${(val / 100000).toFixed(0)}L`} />
                    <Tooltip formatter={(val) => [formatINR(val), '']} contentStyle={{ backgroundColor: '#0A192F', border: '1px solid #D4AF37', borderRadius: '12px', color: '#fff' }} />
                    <Area type="monotone" dataKey="Remaining Balance" stroke="#D4AF37" strokeWidth={3} fill="#D4AF37" fillOpacity={0.2} />
                    <Area type="monotone" dataKey="Total Withdrawn" stroke="#10B981" strokeWidth={2} strokeDasharray="3 3" fill="transparent" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CALCULATOR 5: LUMPSUM VS SIP COMPARISON */}
      {activeCalculator === 'compare' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <h3 className="font-bold text-lg text-[#0A192F] pb-2 border-b border-slate-100">
              Comparison Test Inputs
            </h3>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Total Capital:</span>
                <span className="text-[#0A192F] font-mono text-sm">{formatINR(lumpsumAmount)}</span>
              </div>
              <input 
                type="range" 
                min="100000" 
                max="20000000" 
                step="100000"
                value={lumpsumAmount}
                onChange={(e) => setLumpsumAmount(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-[11px] text-slate-400">
                Equivalent to investing <strong className="text-slate-700">{formatINR(compareResults.monthlyEquivalent)}/mo</strong> via SIP.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Horizon:</span>
                <span className="text-[#0A192F] font-mono text-sm">{compareYears} Years</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="25" 
                step="1"
                value={compareYears}
                onChange={(e) => setCompareYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Expected CAGR (% p.a.):</span>
                <span className="text-[#10B981] font-mono text-sm">{compareRate}%</span>
              </div>
              <input 
                type="range" 
                min="8" 
                max="20" 
                step="0.5"
                value={compareRate}
                onChange={(e) => setCompareRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-[#0A192F] to-[#162C4E] text-white p-5 rounded-2xl border border-[#D4AF37]/30 shadow-md">
                <span className="text-slate-300 text-xs font-medium block">1-Time Lump-sum Growth</span>
                <span className="text-2xl font-black text-[#D4AF37] font-mono mt-1 block">
                  {formatINR(compareResults.lumpsumFV)}
                </span>
                <span className="text-[10px] text-slate-300">All capital compounding from Day 1</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-slate-500 text-xs font-medium block">Rupee-Cost Averaged SIP Growth</span>
                <span className="text-2xl font-black text-[#10B981] font-mono mt-1 block">
                  {formatINR(compareResults.sipFV)}
                </span>
                <span className="text-[10px] text-[#10B981] font-bold">Disciplined Staggered Inflow</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
              <h4 className="font-bold text-slate-800 text-sm sm:text-base">Lumpsum vs Staggered SIP Curve</h4>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={compareResults.chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#64748B' }} tickFormatter={(val) => `₹${(val / 100000).toFixed(0)}L`} />
                    <Tooltip formatter={(val) => [formatINR(val), '']} contentStyle={{ backgroundColor: '#0A192F', border: '1px solid #D4AF37', borderRadius: '12px', color: '#fff' }} />
                    <Area type="monotone" dataKey="Lump-sum Strategy" stroke="#D4AF37" strokeWidth={3} fill="#D4AF37" fillOpacity={0.2} />
                    <Area type="monotone" dataKey="Monthly SIP Strategy" stroke="#10B981" strokeWidth={2} fill="#10B981" fillOpacity={0.1} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Consultation Banner */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-bold text-lg sm:text-xl text-[#0A192F]">Ready to execute your tailored wealth blueprint?</h3>
          <p className="text-xs sm:text-sm text-slate-500">Our certified CFP advisors help you structure automated SIPs, tax shelters, and PMS mandates.</p>
        </div>
        <button 
          onClick={() => setPage('contact')}
          className="btn-primary-gold px-7 py-3.5 text-xs font-bold whitespace-nowrap shadow-md"
        >
          Book Wealth Strategy Call
        </button>
      </div>

    </div>
  );
}
