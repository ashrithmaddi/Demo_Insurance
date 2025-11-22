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
    <div className="space-y-8 pb-16 pt-10">
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Client Dashboard</h1>
            <p className="mt-2 text-slate-600">Welcome back! Here's your financial overview.</p>
          </div>

          {/* Investment Summary */}
          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-600">Total Invested</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                ₹{investmentSummary.totalInvested.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-600">Current Value</p>
              <p className="mt-2 text-2xl font-bold text-green-600">
                ₹{investmentSummary.currentValue.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-600">Returns</p>
              <p className="mt-2 text-2xl font-bold text-indigo-600">
                ₹{investmentSummary.returns.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-medium text-slate-600">Return %</p>
              <p className="mt-2 text-2xl font-bold text-blue-600">
                {investmentSummary.returnPercentage}%
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Upcoming Renewals */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Upcoming Renewals</h2>
              <div className="mt-4 space-y-4">
                {upcomingRenewals.map((renewal, index) => (
                  <div key={index} className="rounded-lg border border-slate-200 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-slate-900">{renewal.policy}</p>
                        <p className="mt-1 text-sm text-slate-600">Due: {renewal.dueDate}</p>
                      </div>
                      <p className="text-lg font-semibold text-indigo-600">
                        ₹{renewal.amount.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 w-full rounded-lg border border-indigo-600 px-4 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50">
                View All Policies
              </button>
            </div>

            {/* Quick Links */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Quick Links</h2>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {quickLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.path}
                    className="flex flex-col items-center rounded-lg border border-slate-200 p-4 text-center transition hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    <span className="text-2xl">{link.icon}</span>
                    <span className="mt-2 text-sm font-medium text-slate-700">{link.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Recent Activity</h2>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="font-medium text-slate-900">SIP Investment - December 2025</p>
                  <p className="text-sm text-slate-600">Mutual Fund - Large Cap</p>
                </div>
                <p className="text-sm font-semibold text-green-600">+₹5,000</p>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="font-medium text-slate-900">Policy Renewal Reminder</p>
                  <p className="text-sm text-slate-600">Health Insurance - Due in 15 days</p>
                </div>
                <p className="text-sm font-semibold text-orange-600">Pending</p>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">Portfolio Review</p>
                  <p className="text-sm text-slate-600">Last updated: 2 days ago</p>
                </div>
                <p className="text-sm font-semibold text-blue-600">View Report</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

