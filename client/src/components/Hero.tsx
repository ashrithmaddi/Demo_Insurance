import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 px-6 py-20 text-white shadow-2xl shadow-primary-900/20">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-40 w-40 rounded-full bg-accent-400/10 blur-2xl" />
      </div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwIDEgMSAwIDEgMCAtMiAwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-40" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-center">
        <div className="max-w-xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-accent-400 animate-pulse" />
            <span className="text-sm font-medium text-white/90">Hello Future Financial Advisory Platform</span>
          </div>
          
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Progress with{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Financial Stability</span>
              <span className="absolute -bottom-2 left-0 h-3 w-full bg-accent-500/40 -rotate-1 rounded" />
            </span>
          </h1>
          
          <p className="text-lg text-primary-100 leading-relaxed">
            Secure your future and protect what matters most with comprehensive financial planning, expert guidance, and innovative tools designed for your success.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/client-solutions"
              className="group relative overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-bold text-primary-700 shadow-xl transition-all hover:shadow-2xl hover:scale-105"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-accent-100 to-accent-50 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative flex items-center gap-2">
                Explore HFG
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            <Link
              to="/contact"
              className="group rounded-full border-2 border-white/50 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white"
            >
              <span className="flex items-center gap-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
                Connect with an Agent
              </span>
            </Link>
          </div>
          
          {/* Trust badges */}
          <div className="flex items-center gap-6 pt-4">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full bg-white/20 ring-2 ring-white/30 flex items-center justify-center text-xs font-bold">
                    {['R', 'A', 'P', 'S'][i - 1]}
                  </div>
                ))}
              </div>
              <span className="text-sm text-white/80">10,000+ Clients Trust Us</span>
            </div>
          </div>
        </div>
        
        <div className="flex-1 max-w-md lg:max-w-lg">
          <div className="relative rounded-2xl bg-white/10 p-6 backdrop-blur-md ring-1 ring-white/20">
            <div className="absolute -right-3 -top-3 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
              NEW
            </div>
            <div className="space-y-4">
              <div className="group rounded-xl bg-white/10 p-4 transition-all hover:bg-white/20 cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/20 text-accent-300">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Client Onboarding</p>
                    <p className="text-sm text-white/70">Seamless journey from discovery to personalized dashboards.</p>
                  </div>
                </div>
              </div>
              
              <div className="group rounded-xl bg-white/10 p-4 transition-all hover:bg-white/20 cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/20 text-accent-300">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Agent Empowerment</p>
                    <p className="text-sm text-white/70">Modern toolkit with CRM, lead management & training.</p>
                  </div>
                </div>
              </div>
              
              <div className="group rounded-xl bg-white/10 p-4 transition-all hover:bg-white/20 cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/20 text-accent-300">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Knowledge Hub</p>
                    <p className="text-sm text-white/70">Financial literacy, insights & calculators for everyone.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

