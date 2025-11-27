const knowledgeSections = [
  {
    title: 'Financial Literacy Hub',
    description:
      'Bite-sized explainers on budgeting, emergency funds, and milestone planning to build resilient households.',
    resources: ['Interactive guides', 'Monthly webinars', 'Printable checklists'],
    icon: '📖',
    color: 'primary',
  },
  {
    title: 'Life Insurance Insights',
    description:
      'Understand term, whole life, and unit-linked plans to pick coverage that matches changing life stages.',
    resources: ['Needs analysis worksheets', 'Product comparisons', 'Claims preparedness tips'],
    icon: '🛡️',
    color: 'accent',
  },
  {
    title: 'Investing Fundamentals',
    description:
      'Demystifying mutual funds, bonds, and deposits with risk profiling and diversification frameworks.',
    resources: ['Risk tolerance quiz', 'Model portfolios', 'Market outlook briefs'],
    icon: '📈',
    color: 'primary',
  },
];

const calculators = [
  { name: 'SIP Calculator', description: 'Project long-term wealth creation with systematic investments.', icon: '📊' },
  { name: 'Retirement Planner', description: 'Estimate retirement corpus, monthly income, and inflation impact.', icon: '🏖️' },
  { name: 'Child Future Planner', description: 'Plan education milestones with cost projections and savings targets.', icon: '🎓' },
];

const FinancialKnowledge = () => {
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
            📚 Learn & Grow
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Financial Knowledge</h1>
          <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
            A curated knowledge base supporting clients, agents, and administrators with actionable insights.
          </p>
        </div>
      </section>

      {/* Knowledge Sections Grid */}
      <section className="px-4 -mt-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-3">
            {knowledgeSections.map((section) => (
              <div key={section.title} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className={`absolute top-0 inset-x-0 h-1 ${section.color === 'primary' ? 'bg-gradient-to-r from-primary-500 to-primary-600' : 'bg-gradient-to-r from-accent-500 to-accent-600'}`} />
                <div className="flex items-center gap-3 mb-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-lg ${section.color === 'primary' ? 'bg-gradient-to-br from-primary-500 to-primary-600 shadow-primary-500/30' : 'bg-gradient-to-br from-accent-500 to-accent-600 shadow-accent-500/30'} text-white text-xl`}>
                    {section.icon}
                  </div>
                  <h2 className={`text-lg font-bold ${section.color === 'primary' ? 'text-primary-700' : 'text-accent-700'}`}>{section.title}</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{section.description}</p>
                <p className="mt-4 text-xs uppercase tracking-wide font-semibold text-slate-400">Resources</p>
                <ul className="mt-2 space-y-2">
                  {section.resources.map((resource) => (
                    <li key={resource} className="flex items-center gap-3 text-sm text-slate-600">
                      <span className={`flex h-5 w-5 items-center justify-center rounded-full ${section.color === 'primary' ? 'bg-primary-100' : 'bg-accent-100'}`}>
                        <svg className={`h-3 w-3 ${section.color === 'primary' ? 'text-primary-600' : 'text-accent-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {resource}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculators Preview Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-500 via-accent-400 to-accent-600 p-8 md:p-12 text-white shadow-2xl shadow-accent-900/20">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary-500/20 blur-2xl" />
            </div>
            
            <div className="relative">
              <div className="md:flex md:items-center md:justify-between mb-8">
                <div>
                  <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm mb-4">
                    🧮 Interactive Tools
                  </span>
                  <h2 className="text-2xl font-bold sm:text-3xl">Financial Calculators Preview</h2>
                  <p className="mt-2 text-accent-100 max-w-lg">
                    Interactive calculators will soon be embedded for quick analysis and scenario planning.
                  </p>
                </div>
                <p className="mt-4 max-w-md text-sm text-white/80 md:mt-0">
                  Phase 1 presents each calculator as a guided flow with data inputs, interpretation tips, and recommended next steps.
                </p>
              </div>
              
              <div className="grid gap-4 md:grid-cols-3">
                {calculators.map((calc) => (
                  <div key={calc.name} className="rounded-2xl bg-white/10 backdrop-blur-sm p-5 ring-1 ring-white/20 transition-all hover:bg-white/20">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{calc.icon}</span>
                      <p className="text-lg font-bold text-white">{calc.name}</p>
                    </div>
                    <p className="text-sm text-white/80">{calc.description}</p>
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

export default FinancialKnowledge;
