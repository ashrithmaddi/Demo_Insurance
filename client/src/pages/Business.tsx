import { Link } from 'react-router-dom';

const Business = () => {
  return (
    <div className="space-y-16 pb-16 pt-10">
      <section className="px-4">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Build a Business with HFG</h1>
            <p className="mt-4 text-lg text-slate-600">
              Join Hello Future Financial Advisory as an agent and build a rewarding career in financial services.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Comprehensive Training</h3>
              <p className="mt-3 text-sm text-slate-600">
                Access to industry-leading training programs, product knowledge, and sales techniques to help you succeed.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Competitive Commissions</h3>
              <p className="mt-3 text-sm text-slate-600">
                Earn attractive commissions on insurance, mutual funds, and other financial products you help clients secure.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Digital Tools & Support</h3>
              <p className="mt-3 text-sm text-slate-600">
                Leverage our modern CRM, lead management system, and marketing tools to grow your client base efficiently.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-12 text-center text-white shadow-xl">
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to Start Building?</h2>
            <p className="mt-4 text-lg text-indigo-100">
              Join thousands of successful agents who are building thriving businesses with Hello Future.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/agent"
                className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-slate-100 shadow-lg"
              >
                Start Building
              </Link>
              <Link
                to="/contact"
                className="rounded-full border-2 border-white px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10 shadow-lg"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-900">What You'll Get</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-indigo-500" />
                  <span>Comprehensive product portfolio</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-indigo-500" />
                  <span>Ongoing training and certification</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-indigo-500" />
                  <span>Marketing and lead generation support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-indigo-500" />
                  <span>Dedicated relationship manager</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-900">Success Stories</h3>
              <p className="mt-4 text-sm text-slate-600">
                "Joining HFG transformed my career. The training and support helped me build a client base of over 500 families in just two years."
              </p>
              <p className="mt-2 text-xs font-semibold text-slate-700">— Priya Sharma, Senior Agent</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Business;

