const milestones = [
  { year: '2015', detail: 'Founded with a mission to simplify financial decisions for emerging families.', icon: '🚀' },
  { year: '2018', detail: 'Expanded to nationwide advisory with 100+ trained financial coaches.', icon: '📈' },
  { year: '2022', detail: 'Launched hybrid advisory combining digital tools with human expertise.', icon: '💡' },
  { year: '2025', detail: 'Building Hello Future platform to unify client, agent, and admin journeys.', icon: '🎯' },
];

const stats = [
  { value: '10,000+', label: 'Families Served' },
  { value: '100+', label: 'Expert Advisors' },
  { value: '15+', label: 'Cities Covered' },
  { value: '₹500Cr+', label: 'Assets Managed' },
];

const About = () => {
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
            About Us
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Our Story</h1>
          <p className="mt-6 text-lg text-primary-100 leading-relaxed max-w-3xl mx-auto">
            Hello Future Financial Advisory began with the belief that every family deserves access to unbiased, practical,
            and culturally relevant financial guidance. We connect aspirations with smart planning tools and compassionate
            experts.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 -mt-12">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="relative overflow-hidden rounded-2xl bg-white p-6 text-center shadow-xl shadow-slate-200/50 ring-1 ring-slate-100">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500" />
                <p className="text-3xl font-bold text-primary-600">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-4">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-white p-8 shadow-lg shadow-slate-200/50 ring-1 ring-primary-100 transition-all hover:shadow-xl">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary-100 transition-transform group-hover:scale-150" />
              <div className="relative">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-primary-700">Events & Community</h2>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  From financial literacy camps in Bengaluru to retirement readiness workshops in Delhi, we have impacted over
                  10,000 individuals through hands-on learning experiences.
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent-50 to-white p-8 shadow-lg shadow-slate-200/50 ring-1 ring-accent-100 transition-all hover:shadow-xl">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-100 transition-transform group-hover:scale-150" />
              <div className="relative">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 text-white shadow-lg shadow-accent-500/30">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-accent-700">Faces of Hello Future</h2>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  Our advisory team blends CFP professionals, insurance specialists, and technology strategists. Together, we
                  ensure every recommendation is personalized, compliant, and future-ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="px-4">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700 mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl font-bold text-slate-900">Milestones</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {milestones.map((item, index) => (
              <div 
                key={item.year} 
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div className={`absolute top-0 left-0 h-full w-1 ${index % 2 === 0 ? 'bg-gradient-to-b from-primary-500 to-primary-600' : 'bg-gradient-to-b from-accent-500 to-accent-600'}`} />
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-2xl">
                    {item.icon}
                  </div>
                  <div>
                    <p className={`text-lg font-bold ${index % 2 === 0 ? 'text-primary-600' : 'text-accent-600'}`}>{item.year}</p>
                    <p className="mt-1 text-slate-600">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

