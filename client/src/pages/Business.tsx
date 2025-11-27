import { Link } from 'react-router-dom';

const benefits = [
  {
    title: 'Comprehensive Training',
    description: 'Access to industry-leading training programs, product knowledge, and sales techniques to help you succeed.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: 'primary',
  },
  {
    title: 'Competitive Commissions',
    description: 'Earn attractive commissions on insurance, mutual funds, and other financial products you help clients secure.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'accent',
  },
  {
    title: 'Digital Tools & Support',
    description: 'Leverage our modern CRM, lead management system, and marketing tools to grow your client base efficiently.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    color: 'primary',
  },
];

const Business = () => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 px-4 py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm mb-4">
            Join Our Team
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">Build a Business with HFG</h1>
          <p className="mt-6 text-lg text-primary-100 max-w-2xl mx-auto">
            Join Hello Future Financial Advisory as an agent and build a rewarding career in financial services.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/agent"
              className="group relative overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-bold text-primary-700 shadow-xl transition-all hover:shadow-2xl hover:scale-105"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-accent-100 to-accent-50 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative flex items-center gap-2">
                Start Building
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            <Link
              to="/contact"
              className="rounded-full border-2 border-white/50 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="px-4 -mt-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className={`absolute top-0 inset-x-0 h-1 ${benefit.color === 'primary' ? 'bg-gradient-to-r from-primary-500 to-primary-600' : 'bg-gradient-to-r from-accent-500 to-accent-600'}`} />
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30 transition-transform group-hover:scale-110">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{benefit.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get & Success Story */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100/50 p-6 ring-1 ring-primary-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">What You'll Get</h3>
              <ul className="space-y-3">
                {[
                  'Comprehensive product portfolio',
                  'Ongoing training and certification',
                  'Marketing and lead generation support',
                  'Dedicated relationship manager',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-500 text-white">
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-100 text-accent-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Success Stories</h3>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm text-slate-600 italic leading-relaxed">
                  "Joining HFG transformed my career. The training and support helped me build a client base of over 500 families in just two years."
                </p>
                <p className="mt-3 text-sm font-bold text-primary-600">— Priya Sharma, Senior Agent</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-500 via-accent-400 to-accent-600 px-8 py-16 text-center text-white shadow-2xl shadow-accent-900/20">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary-500/20 blur-2xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-bold sm:text-4xl">Ready to Transform Your Career?</h2>
              <p className="mt-4 text-lg text-accent-100 max-w-2xl mx-auto">
                Join thousands of successful agents who are building thriving businesses with Hello Future.
              </p>
              <Link
                to="/register"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-accent-700 shadow-xl transition-all hover:shadow-2xl hover:scale-105"
              >
                Get Started Today
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Business;

