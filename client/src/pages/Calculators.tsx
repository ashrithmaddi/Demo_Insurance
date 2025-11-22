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
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-900">SIP Calculator</h3>
      <p className="mt-2 text-sm text-slate-600">Calculate your Systematic Investment Plan returns</p>
      <form onSubmit={calculate} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Monthly Investment (₹)</label>
          <input
            type="number"
            value={monthlyAmount}
            onChange={(e) => setMonthlyAmount(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="100"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Investment Period (Years)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="1"
            max="50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Expected Annual Return (%)</label>
          <input
            type="number"
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="0"
            max="30"
            step="0.1"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Calculate
        </button>
      </form>
      {result && (
        <div className="mt-6 rounded-lg bg-indigo-50 p-4">
          <p className="text-sm font-medium text-indigo-900">{result.title}</p>
          <p className="mt-1 text-2xl font-bold text-indigo-700">{result.value}</p>
          <p className="mt-2 text-xs text-indigo-600">{result.description}</p>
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
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-900">Retirement Calculator</h3>
      <p className="mt-2 text-sm text-slate-600">Plan your retirement savings</p>
      <form onSubmit={calculate} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Current Age</label>
          <input
            type="number"
            value={currentAge}
            onChange={(e) => setCurrentAge(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="18"
            max="70"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Retirement Age</label>
          <input
            type="number"
            value={retirementAge}
            onChange={(e) => setRetirementAge(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="50"
            max="80"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Current Savings (₹)</label>
          <input
            type="number"
            value={currentSavings}
            onChange={(e) => setCurrentSavings(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="0"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Monthly Contribution (₹)</label>
          <input
            type="number"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="0"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Expected Annual Return (%)</label>
          <input
            type="number"
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="0"
            max="15"
            step="0.1"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Calculate
        </button>
      </form>
      {result && (
        <div className="mt-6 rounded-lg bg-indigo-50 p-4">
          <p className="text-sm font-medium text-indigo-900">{result.title}</p>
          <p className="mt-1 text-2xl font-bold text-indigo-700">{result.value}</p>
          <p className="mt-2 text-xs text-indigo-600">{result.description}</p>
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
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-900">Child Future Calculator</h3>
      <p className="mt-2 text-sm text-slate-600">Plan for your child's education and future</p>
      <form onSubmit={calculate} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Child's Current Age</label>
          <input
            type="number"
            value={childAge}
            onChange={(e) => setChildAge(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="0"
            max="18"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Goal Age (e.g., 18 for college)</label>
          <input
            type="number"
            value={goalAge}
            onChange={(e) => setGoalAge(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="1"
            max="30"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Goal Amount (₹)</label>
          <input
            type="number"
            value={goalAmount}
            onChange={(e) => setGoalAmount(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="10000"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Expected Annual Return (%)</label>
          <input
            type="number"
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
            min="0"
            max="15"
            step="0.1"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Calculate
        </button>
      </form>
      {result && (
        <div className="mt-6 rounded-lg bg-indigo-50 p-4">
          <p className="text-sm font-medium text-indigo-900">{result.title}</p>
          <p className="mt-1 text-2xl font-bold text-indigo-700">{result.value}</p>
          <p className="mt-2 text-xs text-indigo-600">{result.description}</p>
        </div>
      )}
    </div>
  );
};

const Calculators = () => {
  return (
    <div className="space-y-16 pb-16 pt-10">
      <section className="px-4">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Financial Calculators</h1>
            <p className="mt-4 text-lg text-slate-600">
              Plan your financial future with our easy-to-use calculators for SIP, retirement, and child education.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <SIPCalculator />
            <RetirementCalculator />
            <ChildFutureCalculator />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Calculators;

