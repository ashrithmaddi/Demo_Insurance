import { useState } from 'react';
import type { FormEvent } from 'react';

interface CalculatorResult {
  title: string;
  value: string;
  description: string;
}

const SIPCalculator = () => {
  const [monthlyAmount, setMonthlyAmount] = useState('');
  const [years, setYears] = useState('');
  const [expectedReturn, setExpectedReturn] = useState('');
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const calculate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const p = parseFloat(monthlyAmount);
    const n = parseFloat(years) * 12;
    const r = parseFloat(expectedReturn) / 100 / 12;

    if (r === 0) {
      const total = p * n;
      setResult({
        title: 'Total Investment',
        value: `₹${total.toLocaleString('en-IN')}`,
        description: `You will invest ₹${total.toLocaleString('en-IN')} over ${years} years.`,
      });
      return;
    }

    const futureValue = p * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
    const invested = p * n;
    const returns = futureValue - invested;

    setResult({
      title: 'Estimated Maturity Value',
      value: `₹${Math.round(futureValue).toLocaleString('en-IN')}`,
      description: `Total invested: ₹${invested.toLocaleString('en-IN')} | Returns: ₹${Math.round(returns).toLocaleString('en-IN')}`,
    });
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:shadow-xl">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-500 to-primary-600" />
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">SIP Calculator</h3>
          <p className="text-sm text-slate-500">Systematic Investment Plan</p>
        </div>
      </div>
      <form onSubmit={calculate} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700">Monthly Investment (₹)</label>
          <input
            type="number"
            value={monthlyAmount}
            onChange={(e) => setMonthlyAmount(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
            required
            min="100"
            placeholder="10000"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Investment Period (Years)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
            required
            min="1"
            max="50"
            placeholder="10"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Expected Annual Return (%)</label>
          <input
            type="number"
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
            required
            min="0"
            max="30"
            step="0.1"
            placeholder="12"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-primary-500/30 transition-all hover:shadow-xl hover:shadow-primary-500/40"
        >
          Calculate
        </button>
      </form>
      {result && (
        <div className="mt-6 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100/50 p-4 ring-1 ring-primary-200">
          <p className="text-sm font-semibold text-primary-700">{result.title}</p>
          <p className="mt-1 text-3xl font-bold text-primary-600">{result.value}</p>
          <p className="mt-2 text-xs text-primary-600/80">{result.description}</p>
        </div>
      )}
    </div>
  );
};

const RetirementCalculator = () => {
  const [currentAge, setCurrentAge] = useState('');
  const [retirementAge, setRetirementAge] = useState('');
  const [currentSavings, setCurrentSavings] = useState('');
  const [monthlyContribution, setMonthlyContribution] = useState('');
  const [expectedReturn, setExpectedReturn] = useState('');
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const calculate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const years = parseFloat(retirementAge) - parseFloat(currentAge);
    const pv = parseFloat(currentSavings);
    const pmt = parseFloat(monthlyContribution);
    const r = parseFloat(expectedReturn) / 100 / 12;
    const n = years * 12;

    if (r === 0) {
      const total = pv + pmt * n;
      setResult({
        title: 'Retirement Corpus',
        value: `₹${total.toLocaleString('en-IN')}`,
        description: `You will accumulate ₹${total.toLocaleString('en-IN')} by age ${retirementAge}.`,
      });
      return;
    }

    const futureValue = pv * Math.pow(1 + r, n) + pmt * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
    const invested = pv + pmt * n;

    setResult({
      title: 'Estimated Retirement Corpus',
      value: `₹${Math.round(futureValue).toLocaleString('en-IN')}`,
      description: `Total invested: ₹${invested.toLocaleString('en-IN')} | Growth: ₹${Math.round(futureValue - invested).toLocaleString('en-IN')}`,
    });
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:shadow-xl">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-400 to-primary-500" />
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-500 text-white shadow-lg shadow-primary-400/30">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">Retirement Calculator</h3>
          <p className="text-sm text-slate-500">Plan your golden years</p>
        </div>
      </div>
      <form onSubmit={calculate} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700">Current Age</label>
            <input
              type="number"
              value={currentAge}
              onChange={(e) => setCurrentAge(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
              required
              min="18"
              max="70"
              placeholder="30"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Retirement Age</label>
            <input
              type="number"
              value={retirementAge}
              onChange={(e) => setRetirementAge(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
              required
              min="50"
              max="80"
              placeholder="60"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Current Savings (₹)</label>
          <input
            type="number"
            value={currentSavings}
            onChange={(e) => setCurrentSavings(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
            required
            min="0"
            placeholder="500000"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Monthly Contribution (₹)</label>
          <input
            type="number"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
            required
            min="0"
            placeholder="15000"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Expected Annual Return (%)</label>
          <input
            type="number"
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
            required
            min="0"
            max="15"
            step="0.1"
            placeholder="10"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-primary-600 to-primary-400 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-primary-500/30 transition-all hover:shadow-xl hover:shadow-primary-500/40"
        >
          Calculate
        </button>
      </form>
      {result && (
        <div className="mt-6 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100/40 p-4 ring-1 ring-primary-200">
          <p className="text-sm font-semibold text-primary-700">{result.title}</p>
          <p className="mt-1 text-3xl font-bold text-primary-600">{result.value}</p>
          <p className="mt-2 text-xs text-primary-600/80">{result.description}</p>
        </div>
      )}
    </div>
  );
};

const ChildFutureCalculator = () => {
  const [childAge, setChildAge] = useState('');
  const [goalAge, setGoalAge] = useState('');
  const [goalAmount, setGoalAmount] = useState('');
  const [expectedReturn, setExpectedReturn] = useState('');
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const calculate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const years = parseFloat(goalAge) - parseFloat(childAge);
    const fv = parseFloat(goalAmount);
    const r = parseFloat(expectedReturn) / 100 / 12;
    const n = years * 12;

    if (r === 0) {
      const monthly = fv / n;
      setResult({
        title: 'Monthly Investment Required',
        value: `₹${Math.round(monthly).toLocaleString('en-IN')}`,
        description: `Invest ₹${Math.round(monthly).toLocaleString('en-IN')} monthly for ${years} years.`,
      });
      return;
    }

    const monthlyInvestment = (fv * r) / ((Math.pow(1 + r, n) - 1) * (1 + r));
    const totalInvested = monthlyInvestment * n;

    setResult({
      title: 'Monthly Investment Required',
      value: `₹${Math.round(monthlyInvestment).toLocaleString('en-IN')}`,
      description: `Total invested: ₹${Math.round(totalInvested).toLocaleString('en-IN')} | Growth: ₹${Math.round(fv - totalInvested).toLocaleString('en-IN')}`,
    });
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:shadow-xl">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-400 to-primary-500" />
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-300 text-white shadow-lg shadow-primary-500/30">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">Child Future Calculator</h3>
          <p className="text-sm text-slate-500">Education & future planning</p>
        </div>
      </div>
      <form onSubmit={calculate} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold text-slate-700">Child's Age</label>
            <input
              type="number"
              value={childAge}
              onChange={(e) => setChildAge(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
              required
              min="0"
              max="18"
              placeholder="5"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700">Goal Age</label>
            <input
              type="number"
              value={goalAge}
              onChange={(e) => setGoalAge(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
              required
              min="1"
              max="30"
              placeholder="18"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Goal Amount (₹)</label>
          <input
            type="number"
            value={goalAmount}
            onChange={(e) => setGoalAmount(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
            required
            min="10000"
            placeholder="2500000"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Expected Annual Return (%)</label>
          <input
            type="number"
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
            required
            min="0"
            max="15"
            step="0.1"
            placeholder="12"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-primary-600 to-primary-400 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-primary-500/30 transition-all hover:shadow-xl"
        >
          Calculate
        </button>
      </form>
      {result && (
        <div className="mt-6 rounded-xl bg-gradient-to-br from-primary-50 via-white to-primary-50 p-4 ring-1 ring-primary-200">
          <p className="text-sm font-semibold text-primary-700">{result.title}</p>
          <p className="mt-1 text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">{result.value}</p>
          <p className="mt-2 text-xs text-slate-600">{result.description}</p>
        </div>
      )}
    </div>
  );
};

const Calculators = () => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 px-4 py-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary-400/20 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm mb-4">
            Plan Your Future
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Financial Calculators</h1>
          <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
            Plan your financial future with our easy-to-use calculators for SIP, retirement, and child education.
          </p>
        </div>
      </section>

      <section className="px-4 -mt-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <SIPCalculator />
            <RetirementCalculator />
            <ChildFutureCalculator />
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-2xl bg-gradient-to-br from-primary-50 via-white to-primary-50 p-8 ring-1 ring-primary-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Investment Tips</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: 'Start Early', desc: 'The power of compounding works best over long periods.', icon: '⏰' },
                { title: 'Stay Consistent', desc: 'Regular investments help average out market volatility.', icon: '📈' },
                { title: 'Review Regularly', desc: 'Adjust your investments based on life changes and goals.', icon: '🔍' },
              ].map((tip) => (
                <div key={tip.title} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                  <span className="text-2xl">{tip.icon}</span>
                  <div>
                    <h3 className="font-bold text-slate-900">{tip.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Calculators;

