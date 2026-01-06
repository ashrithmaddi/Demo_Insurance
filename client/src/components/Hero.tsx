import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 px-6 py-24 text-white shadow-2xl shadow-primary-900/30">
      {/* Enhanced Decorative elements with more visual impact */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large glowing blob - top right */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gradient-to-br from-primary-300/40 to-primary-400/20 blur-3xl animate-pulse" />
        
        {/* Secondary blob - bottom left */}
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-gradient-to-tr from-primary-200/30 to-white/20 blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        
        {/* Accent blob - center right */}
        <div className="absolute right-1/4 top-1/3 h-56 w-56 rounded-full bg-gradient-to-br from-primary-300/20 to-transparent blur-2xl" />
        
        {/* Additional accent glow */}
        <div className="absolute left-1/4 bottom-1/4 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      </div>
      
      {/* Animated Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwIDEgMSAwIDEgMCAtMiAwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-50" />
      
      {/* Animated border accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-center">
        <div className="max-w-xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-white/25 to-white/10 px-4 py-2.5 backdrop-blur-md border border-white/20 shadow-lg shadow-primary-900/20">
            <span className="flex h-2.5 w-2.5 rounded-full bg-white/80 animate-pulse shadow-lg shadow-white/50" />
            <span className="text-sm font-semibold text-white drop-shadow-lg">Hello Future Financial Advisory Platform</span>
          </div>
          
          <h1 className="text-5xl font-black leading-tight sm:text-6xl lg:text-7xl drop-shadow-lg">
            Progress with{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-white via-primary-50 to-white bg-clip-text text-transparent">Financial Stability</span>
              <span className="absolute -bottom-3 left-0 h-4 w-full bg-gradient-to-r from-transparent via-white/50 to-transparent -rotate-1 rounded blur-sm" />
            </span>
          </h1>
          
          <p className="text-xl text-white/90 leading-relaxed drop-shadow-md font-medium">
            Secure your future and protect what matters most with comprehensive financial planning, expert guidance, and innovative tools designed for your success.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              to="/company#solutions"
              className="group relative overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-bold text-primary-700 shadow-2xl shadow-white/40 transition-all hover:shadow-2xl hover:scale-110 hover:-translate-y-1"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary-100 to-primary-50 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                Explore HFG
                <svg className="h-5 w-5 transition-transform group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            <Link
              to="/contact"
              className="group relative rounded-full border-2 border-white/70 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/25 hover:border-white/90 hover:scale-110 hover:-translate-y-1 shadow-lg shadow-primary-900/30"
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                <svg className="h-5 w-5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
                Connect with an Agent
              </span>
            </Link>
          </div>
          
          {/* Trust badges */}
          <div className="flex items-center gap-8 pt-6">
            <div className="flex items-center gap-3 bg-white/15 backdrop-blur-md rounded-full px-6 py-3 border border-white/20 shadow-lg">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-300 to-primary-400/70 ring-3 ring-white/40 flex items-center justify-center text-xs font-bold text-white shadow-lg hover:scale-110 transition-transform">
                    {['R', 'A', 'P', 'S'][i - 1]}
                  </div>
                ))}
              </div>
              <span className="text-sm font-semibold text-white drop-shadow">10,000+ Clients Trust Us</span>
            </div>
            
            {/* Additional trust indicator */}
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 3.062v6.218c0 1.126-.694 2.102-1.694 2.684a2.967 2.967 0 01-.496-6.203 2.968 2.968 0 00-2.631-2.633 2.968 2.968 0 00-2.631 2.633 2.967 2.967 0 01-.496 6.203c-1 -.582-1.694-1.558-1.694-2.684V6.517c0-1.066.675-1.995 1.625-2.62-.02-.833.023-1.681.195-2.542z" clipRule="evenodd" />
              </svg>
              <span>Trusted & Certified</span>
            </div>
          </div>
        </div>
        
        <div className="flex-1 max-w-md lg:max-w-lg">
          <div className="relative rounded-3xl bg-gradient-to-br from-white/95 to-primary-50/80 backdrop-blur-sm p-8 border border-primary-200/40 shadow-2xl shadow-primary-900/20">
            {/* Decorative gradient background */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-100/10 via-transparent to-primary-200/10 pointer-events-none" />
            
            {/* Top accent line */}
            <div className="absolute top-0 left-12 right-12 h-1 bg-gradient-to-r from-transparent via-primary-300 to-transparent rounded-full" />
            
            <div className="relative space-y-5">
              {/* Feature Card 1 */}
              <div className="group rounded-2xl bg-white p-5 transition-all duration-300 hover:bg-gradient-to-br hover:from-primary-50 hover:to-white hover:shadow-xl hover:-translate-y-2 cursor-pointer border border-primary-100/50 shadow-lg shadow-primary-100/30 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400/0 to-primary-500/0 group-hover:from-primary-400/10 group-hover:to-primary-500/5 transition-all rounded-2xl" />
                
                <div className="relative flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex-shrink-0 shadow-lg shadow-primary-500/40 group-hover:shadow-xl group-hover:scale-110 transition-transform">
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold text-primary-700 group-hover:text-primary-800 transition-colors">Client Onboarding</p>
                    <p className="text-sm text-slate-600 mt-1.5 leading-snug">Seamless journey from discovery to personalized dashboards.</p>
                  </div>
                </div>
              </div>
              
              {/* Feature Card 2 */}
              <div className="group rounded-2xl bg-white p-5 transition-all duration-300 hover:bg-gradient-to-br hover:from-primary-50 hover:to-white hover:shadow-xl hover:-translate-y-2 cursor-pointer border border-primary-100/50 shadow-lg shadow-primary-100/30 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400/0 to-primary-500/0 group-hover:from-primary-400/10 group-hover:to-primary-500/5 transition-all rounded-2xl" />
                
                <div className="relative flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex-shrink-0 shadow-lg shadow-primary-500/40 group-hover:shadow-xl group-hover:scale-110 transition-transform">
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold text-primary-700 group-hover:text-primary-800 transition-colors">Agent Empowerment</p>
                    <p className="text-sm text-slate-600 mt-1.5 leading-snug">Modern toolkit with CRM, lead management & training.</p>
                  </div>
                </div>
              </div>
              
              {/* Feature Card 3 */}
              <div className="group rounded-2xl bg-white p-5 transition-all duration-300 hover:bg-gradient-to-br hover:from-primary-50 hover:to-white hover:shadow-xl hover:-translate-y-2 cursor-pointer border border-primary-100/50 shadow-lg shadow-primary-100/30 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400/0 to-primary-500/0 group-hover:from-primary-400/10 group-hover:to-primary-500/5 transition-all rounded-2xl" />
                
                <div className="relative flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex-shrink-0 shadow-lg shadow-primary-500/40 group-hover:shadow-xl group-hover:scale-110 transition-transform">
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold text-primary-700 group-hover:text-primary-800 transition-colors">Knowledge Hub</p>
                    <p className="text-sm text-slate-600 mt-1.5 leading-snug">Financial literacy, insights & calculators for everyone.</p>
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

