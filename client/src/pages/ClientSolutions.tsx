const solutionGroups = [
  {
    title: 'Business Strategies',
    description:
      'From startup protection to enterprise continuity plans, we co-create strategies that match business growth.',
    bullets: ['Risk coverage audits', 'Cash flow optimization', 'Succession & continuity planning'],
    icon: '💼',
    color: 'primary',
  },
  {
    title: 'Educational & Retirement Planning',
    description:
      'Goal-based plans that combine systematic investment strategies with insurance to secure future milestones.',
    bullets: ['SIP & goal calculators', 'Tax aligned investments', 'Retirement income projections'],
    icon: '📚',
    color: 'accent',
  },
  {
    title: 'Estate & Legacy Planning',
    description:
      'Holistic support that aligns wills, trusts, and asset transfers with family values and compliance requirements.',
    bullets: ['Estate documentation', 'Inheritance mapping', 'Cross-border advisory network'],
    icon: '🏠',
    color: 'primary',
  },
];

const testimonials = [
  {
    name: 'Rohit & Ananya',
    role: 'Young Professionals',
    quote:
      'Hello Future helped us balance our wedding, home purchase, and retirement savings without compromising lifestyle.',
    avatar: 'RA',
  },
  {
    name: 'S. Iyer',
    role: 'SME Owner',
    quote: 'They brought structure to our employee insurance program and guided us through responsible business lending.',
    avatar: 'SI',
  },
];

const ClientSolutions = () => {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 px-4 py-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm mb-4">
            Tailored Solutions
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Client Solutions</h1>
          <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
            Digital-first journeys supported by expert advisors who create clarity, confidence, and measurable outcomes.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="px-4 -mt-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-3">
            {solutionGroups.map((group) => (
              <div key={group.title} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className={`absolute top-0 inset-x-0 h-1 ${group.color === 'primary' ? 'bg-gradient-to-r from-primary-500 to-primary-600' : 'bg-gradient-to-r from-accent-500 to-accent-600'}`} />
                <div className="flex items-center gap-3 mb-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-lg ${group.color === 'primary' ? 'bg-gradient-to-br from-primary-500 to-primary-600 shadow-primary-500/30' : 'bg-gradient-to-br from-accent-500 to-accent-600 shadow-accent-500/30'} text-white text-xl`}>
                    {group.icon}
                  </div>
                  <h2 className={`text-xl font-bold ${group.color === 'primary' ? 'text-primary-700' : 'text-accent-700'}`}>{group.title}</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{group.description}</p>
                <ul className="mt-4 space-y-2">
                  {group.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-3 text-sm text-slate-600">
                      <span className={`flex h-5 w-5 items-center justify-center rounded-full ${group.color === 'primary' ? 'bg-primary-100' : 'bg-accent-100'}`}>
                        <svg className={`h-3 w-3 ${group.color === 'primary' ? 'text-primary-600' : 'text-accent-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-50 via-white to-accent-50 p-8 md:p-12 ring-1 ring-primary-100">
            <div className="absolute -right-20 top-0 h-60 w-60 rounded-full bg-primary-100/50 blur-3xl" />
            <div className="absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-accent-100/50 blur-2xl" />
            
            <div className="relative">
              <div className="text-center mb-10">
                <span className="inline-block rounded-full bg-accent-100 px-4 py-1.5 text-sm font-semibold text-accent-700 mb-4">
                  Client Stories
                </span>
                <h2 className="text-3xl font-bold text-slate-900">Success Stories</h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.name} className="relative rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-100">
                    <svg className="absolute top-4 right-4 h-8 w-8 text-primary-100" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <p className="text-slate-600 italic leading-relaxed">"{testimonial.quote}"</p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-white font-bold text-sm">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{testimonial.name}</p>
                        <p className="text-xs text-primary-600">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientSolutions;
