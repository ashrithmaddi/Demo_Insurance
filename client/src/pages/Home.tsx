import { Link } from 'react-router-dom';
import Hero from '../components/Hero';

const coreServices = [
  {
    title: 'Insurance Planning',
    description: 'Life and health insurance strategies tailored for families, professionals, and entrepreneurs.',
  },
  {
    title: 'Wealth Management',
    description: 'Mutual funds, bonds, and deposits that balance growth with protection for every goal.',
  },
  {
    title: 'Loans & Credit Advisory',
    description: 'Personalized guidance to secure home, education, and business financing responsibly.',
  },
];

const dashboards = [
  {
    name: 'Client Dashboards',
    items: ['Goal tracking', 'Portfolio snapshots', 'Action reminders'],
  },
  {
    name: 'Agent Portal',
    items: ['Lead management', 'Onboarding workflows', 'Training resources'],
  },
  {
    name: 'Admin Console',
    items: ['Compliance monitoring', 'Content management', 'User role controls'],
  },
];

const Home = () => {
  return (
    <div className="space-y-16 pb-16 pt-10">
      <div className="px-4">
        <div className="mx-auto max-w-6xl">
          <Hero />
        </div>
      </div>

      {/* New Content Sections */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-indigo-50 to-white p-6 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Do not avoid Financial Security</h3>
              <p className="mt-3 text-sm text-slate-600">
                Take proactive steps today to secure your financial future. Avoid the pitfalls of delayed planning and build a solid foundation.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Protect Your Family Members</h3>
              <p className="mt-3 text-sm text-slate-600">
                Ensure your loved ones are financially protected with comprehensive life and health insurance coverage tailored to your family's needs.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-purple-50 to-white p-6 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-purple-600 text-white">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Create intact your standard of living</h3>
              <p className="mt-3 text-sm text-slate-600">
                Maintain and enhance your lifestyle through strategic wealth management, investments, and retirement planning.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-green-50 to-white p-6 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Build a Life Legacy</h3>
              <p className="mt-3 text-sm text-slate-600">
                Create a lasting financial legacy for future generations through estate planning, wealth transfer, and strategic investments.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-orange-50 to-white p-6 shadow-sm md:col-span-2 lg:col-span-1">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 text-white">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Strategies for Uncertainties of Life</h3>
              <p className="mt-3 text-sm text-slate-600 mb-4">
                Partner with trusted insurance providers to navigate life's uncertainties with confidence.
              </p>
              <div className="flex flex-wrap gap-4 mt-4">
                <div className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-200">LIC</div>
                <div className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-200">Star Health</div>
                <div className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-200">OIC</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start Your Journey Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-12 text-white shadow-xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Start Your Journey to Financial Independence</h2>
            <p className="mt-4 text-lg text-indigo-100">
              Take the first step towards a secure financial future. Connect with our expert advisors today.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-slate-100 shadow-lg"
            >
              Connect with an Agent
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-slate-900">Advisory Excellence for Every Life Stage</h2>
            <p className="mt-3 text-lg text-slate-600">
              From protecting loved ones to building wealth, Hello Future brings expert insights and digital-first tools
              to shape lasting financial futures.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {coreServices.map((service) => (
              <div key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-indigo-700">{service.title}</h3>
                <p className="mt-3 text-sm text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white/80 py-16">
        <div className="mx-auto max-w-6xl space-y-10 px-4">
          <div className="md:flex md:items-center md:justify-between">
            <h2 className="text-3xl font-semibold text-slate-900">Unified Journeys for Clients, Agents, and Admins</h2>
            <p className="mt-4 max-w-2xl text-slate-600 md:mt-0">
              A connected workspace where every stakeholder sees the data, workflows, and insights needed to make
              confident decisions.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {dashboards.map((dashboard) => (
              <div key={dashboard.name} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-indigo-700">{dashboard.name}</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {dashboard.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-indigo-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4">
        <div className="mx-auto max-w-6xl rounded-3xl bg-indigo-50 px-6 py-10 md:px-10">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-indigo-900">Experience the Future of Financial Advisory</h2>
              <p className="text-slate-700">
                Go from awareness to activation with streamlined onboarding, intuitive dashboards, and rich financial
                education that builds trust.
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>✔ Personalized client journeys</li>
                <li>✔ Analytics-backed advisory decisions</li>
                <li>✔ Consistent communication across teams</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">What&apos;s coming next?</h3>
              <p className="mt-3 text-sm text-slate-600">
                Phase 2 will introduce live data integrations, advanced analytics dashboards, and multi-language
                support. Phase 3 will activate automated compliance, investment marketplaces, and client mobile apps.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

