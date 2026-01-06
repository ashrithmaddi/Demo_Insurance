import { Link } from 'react-router-dom';
import Hero from '../components/Hero';

const coreServices = [
  {
    title: 'Insurance Planning',
    description: 'Life and health insurance strategies tailored for families, professionals, and entrepreneurs.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Wealth Management',
    description: 'Mutual funds, bonds, and deposits that balance growth with protection for every goal.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Loans & Credit Advisory',
    description: 'Personalized guidance to secure home, education, and business financing responsibly.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
];

const dashboards = [
  {
    name: 'Client Dashboards',
    items: ['Goal tracking', 'Portfolio snapshots', 'Action reminders'],
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    name: 'Agent Portal',
    items: ['Lead management', 'Onboarding workflows', 'Training resources'],
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: 'Admin Console',
    items: ['Compliance monitoring', 'Content management', 'User role controls'],
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const Home = () => {
  return (
    <div className="space-y-20 pb-20 pt-10">
      <div className="px-4">
        <div className="mx-auto max-w-6xl">
          <Hero />
        </div>
      </div>

      {/* Feature Cards Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700 mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Your Financial Security Partner</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              Take proactive steps today to secure your financial future with our comprehensive solutions.
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-white p-6 shadow-lg shadow-primary-100/30 ring-1 ring-primary-100 transition-all hover:shadow-xl hover:shadow-primary-200/50 hover:-translate-y-1">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl from-primary-100 to-transparent rounded-bl-full opacity-70" />
              <div className="relative">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-primary-800">Financial Security First</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Take proactive steps today to secure your financial future. Avoid the pitfalls of delayed planning and build a solid foundation.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-white p-6 shadow-lg shadow-primary-100/30 ring-1 ring-primary-100 transition-all hover:shadow-xl hover:shadow-primary-200/50 hover:-translate-y-1">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl from-primary-100 to-transparent rounded-bl-full opacity-70" />
              <div className="relative">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-primary-800">Protect Your Family</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Ensure your loved ones are financially protected with comprehensive life and health insurance coverage tailored to your needs.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-white p-6 shadow-lg shadow-primary-100/30 ring-1 ring-primary-100 transition-all hover:shadow-xl hover:shadow-primary-200/50 hover:-translate-y-1">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl from-primary-100 to-transparent rounded-bl-full opacity-70" />
              <div className="relative">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-primary-800">Maintain Your Lifestyle</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Maintain and enhance your lifestyle through strategic wealth management, investments, and retirement planning.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-white p-6 shadow-lg shadow-primary-100/30 ring-1 ring-primary-100 transition-all hover:shadow-xl hover:shadow-primary-200/50 hover:-translate-y-1">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl from-primary-100 to-transparent rounded-bl-full opacity-70" />
              <div className="relative">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-primary-800">Build a Life Legacy</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Create a lasting financial legacy for future generations through estate planning, wealth transfer, and strategic investments.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-white p-6 shadow-lg shadow-primary-100/30 ring-1 ring-primary-100 transition-all hover:shadow-xl hover:shadow-primary-200/50 hover:-translate-y-1 md:col-span-2 lg:col-span-1">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl from-primary-100 to-transparent rounded-bl-full opacity-70" />
              <div className="relative">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-primary-800">Navigate Life's Uncertainties</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed mb-4">
                  Partner with trusted insurance providers to navigate life's uncertainties with confidence.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="inline-flex items-center rounded-lg bg-primary-100 px-3 py-1.5 text-xs font-bold text-primary-800 ring-1 ring-primary-200">LIC</span>
                  <span className="inline-flex items-center rounded-lg bg-primary-50 px-3 py-1.5 text-xs font-bold text-primary-700 ring-1 ring-primary-200">Star Health</span>
                  <span className="inline-flex items-center rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200">OIC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 px-8 py-16 text-center text-white shadow-2xl shadow-primary-900/20">
            {/* Decorative elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary-400/20 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            </div>
            
            <div className="relative">
              <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur-sm mb-4">
                🚀 Start Your Journey
              </span>
              <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Financial Independence Awaits</h2>
              <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
                Take the first step towards a secure financial future. Connect with our expert advisors today.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to="/company#contact"
                  className="group relative overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-bold text-primary-700 shadow-xl transition-all hover:shadow-2xl hover:scale-105"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-primary-100 to-primary-50 opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="relative flex items-center gap-2">
                    Connect with an Agent
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>
                <Link
                  to="/calculators"
                  className="rounded-full border-2 border-white/50 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white"
                >
                  Try Our Calculators
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700 mb-4">
              Our Services
            </span>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Advisory Excellence for Every Life Stage</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              From protecting loved ones to building wealth, Hello Future brings expert insights and digital-first tools
              to shape lasting financial futures.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {coreServices.map((service) => (
              <div key={service.title} className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-white p-8 shadow-lg shadow-primary-100/30 ring-1 ring-primary-100 transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-primary-100 to-primary-50 transition-transform group-hover:scale-150" />
                <div className="relative">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500 text-white transition-colors group-hover:bg-primary-600">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary-800">{service.title}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboards Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-white to-primary-100/30" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwIDEgMSAwIDEgMCAtMiAwIiBmaWxsPSJyZ2JhKDI0OSwgMTE1LCAyMiwgMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-60" />
        
        <div className="relative mx-auto max-w-6xl space-y-10 px-4">
          <div className="md:flex md:items-end md:justify-between">
            <div>
              <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700 mb-4">
                Platform Features
              </span>
              <h2 className="text-3xl font-bold text-slate-900">Unified Journeys for Everyone</h2>
            </div>
            <p className="mt-4 max-w-xl text-slate-600 md:mt-0 md:text-right">
              A connected workspace where every stakeholder sees the data, workflows, and insights needed.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {dashboards.map((dashboard, index) => (
              <div 
                key={dashboard.name} 
                className={`group relative overflow-hidden rounded-2xl p-6 shadow-lg transition-all hover:shadow-xl hover:-translate-y-1 ${
                  index === 0 ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white' :
                  index === 1 ? 'bg-gradient-to-br from-primary-400 to-primary-500 text-white' :
                  'bg-gradient-to-br from-primary-50 to-white ring-1 ring-primary-100'
                }`}
              >
                <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full ${
                  index < 2 ? 'bg-white/10' : 'bg-primary-100'
                } transition-transform group-hover:scale-150`} />
                <div className="relative">
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                    index < 2 ? 'bg-white/20' : 'bg-primary-500 text-white'
                  }`}>
                    {dashboard.icon}
                  </div>
                  <h3 className={`text-lg font-bold ${index < 2 ? 'text-white' : 'text-primary-800'}`}>{dashboard.name}</h3>
                  <ul className="mt-4 space-y-2">
                    {dashboard.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm">
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full ${
                          index < 2 ? 'bg-white/20' : 'bg-primary-100'
                        }`}>
                          <svg className={`h-3 w-3 ${index < 2 ? 'text-white' : 'text-primary-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className={index < 2 ? 'text-white/90' : 'text-slate-600'}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Vision Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-50 via-white to-primary-100/50 p-8 md:p-12 ring-1 ring-primary-100">
            <div className="absolute -right-20 top-0 h-60 w-60 rounded-full bg-primary-100/50 blur-3xl" />
            <div className="absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-primary-200/50 blur-2xl" />
            
            <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
              <div className="space-y-6">
                <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700">
                  Our Vision
                </span>
                <h2 className="text-3xl font-bold text-slate-900">Experience the Future of Financial Advisory</h2>
                <p className="text-slate-600 leading-relaxed">
                  Go from awareness to activation with streamlined onboarding, intuitive dashboards, and rich financial
                  education that builds trust.
                </p>
                <ul className="space-y-3">
                  {['Personalized client journeys', 'Analytics-backed advisory decisions', 'Consistent communication across teams'].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-700">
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
              <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-primary-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">What's Coming Next?</h3>
                </div>
                <div className="space-y-4">
                  <div className="rounded-xl bg-primary-50 p-4 ring-1 ring-primary-100">
                    <p className="text-sm font-semibold text-primary-700">Phase 2</p>
                    <p className="text-sm text-slate-600 mt-1">Live data integrations, advanced analytics dashboards, and multi-language support.</p>
                  </div>
                  <div className="rounded-xl bg-primary-50 p-4 ring-1 ring-primary-100">
                    <p className="text-sm font-semibold text-primary-700">Phase 3</p>
                    <p className="text-sm text-slate-600 mt-1">Automated compliance, investment marketplaces, and client mobile apps.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

