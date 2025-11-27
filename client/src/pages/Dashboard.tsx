import { Link } from 'react-router-dom';

const Dashboard = () => {
  const investmentSummary = {
    totalInvested: 1250000,
    currentValue: 1425000,
    returns: 175000,
    returnPercentage: 14.0,
  };

  const upcomingRenewals = [
    { policy: 'Life Insurance - Term Plan', amount: 25000, dueDate: '2025-12-15' },
    { policy: 'Health Insurance - Family', amount: 15000, dueDate: '2025-12-20' },
    { policy: 'Motor Insurance', amount: 8000, dueDate: '2026-01-05' },
  ];

  const quickLinks = [
    { title: 'SIP Calculator', path: '/calculators', icon: '📊' },
    { title: 'Retirement Calculator', path: '/calculators', icon: '🏖️' },
    { title: 'Child Future Calculator', path: '/calculators', icon: '🎓' },
    { title: 'Financial Knowledge', path: '/knowledge', icon: '📚' },
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 px-4 py-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm mb-2">
                Welcome Back! 👋
              </span>
              <h1 className="text-3xl font-bold text-white">Client Dashboard</h1>
              <p className="mt-2 text-primary-100">Here's your financial overview at a glance.</p>
            </div>
            <div className="hidden md:flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 -mt-8">
        <div className="mx-auto max-w-6xl">
          {/* Investment Summary */}
          <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-slate-400 to-slate-500" />
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                  <svg className="h-5 w-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-slate-600">Total Invested</p>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                ₹{investmentSummary.totalInvested.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-500 to-primary-600" />
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100">
                  <svg className="h-5 w-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-slate-600">Current Value</p>
              </div>
              <p className="text-2xl font-bold text-primary-600">
                ₹{investmentSummary.currentValue.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-accent-500 to-accent-600" />
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-100">
                  <svg className="h-5 w-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-slate-600">Returns</p>
              </div>
              <p className="text-2xl font-bold text-accent-600">
                ₹{investmentSummary.returns.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-secondary-500 to-secondary-600" />
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-100">
                  <svg className="h-5 w-5 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-slate-600">Return %</p>
              </div>
              <p className="text-2xl font-bold text-secondary-600">
                {investmentSummary.returnPercentage}%
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Upcoming Renewals */}
            <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500" />
              <h2 className="text-xl font-bold text-slate-900 mb-4">Upcoming Renewals</h2>
              <div className="space-y-3">
                {upcomingRenewals.map((renewal, index) => (
                  <div key={index} className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-slate-900">{renewal.policy}</p>
                        <p className="mt-1 text-sm text-slate-500">Due: {renewal.dueDate}</p>
                      </div>
                      <p className="text-lg font-bold text-primary-600">
                        ₹{renewal.amount.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 w-full rounded-xl border-2 border-primary-200 px-4 py-3 text-sm font-semibold text-primary-600 transition-all hover:bg-primary-50 hover:border-primary-300">
                View All Policies
              </button>
            </div>

            {/* Quick Links */}
            <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-accent-500 to-primary-500" />
              <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Links</h2>
              <div className="grid grid-cols-2 gap-3">
                {quickLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.path}
                    className="group flex flex-col items-center rounded-xl bg-slate-50 p-4 text-center ring-1 ring-slate-100 transition-all hover:bg-primary-50 hover:ring-primary-200 hover:-translate-y-0.5"
                  >
                    <span className="text-3xl mb-2">{link.icon}</span>
                    <span className="text-sm font-medium text-slate-700 group-hover:text-primary-700">{link.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-6 relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-secondary-500" />
            <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100">
                    <svg className="h-5 w-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">SIP Investment - December 2025</p>
                    <p className="text-sm text-slate-500">Mutual Fund - Large Cap</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-primary-600">+₹5,000</p>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-100">
                    <svg className="h-5 w-5 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Policy Renewal Reminder</p>
                    <p className="text-sm text-slate-500">Health Insurance - Due in 15 days</p>
                  </div>
                </div>
                <span className="rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-700">Pending</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-100">
                    <svg className="h-5 w-5 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Portfolio Review</p>
                    <p className="text-sm text-slate-500">Last updated: 2 days ago</p>
                  </div>
                </div>
                <button className="text-sm font-semibold text-secondary-600 hover:text-secondary-700">View Report</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

