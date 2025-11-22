const knowledgeSections = [
  {
    title: 'Financial Literacy Hub',
    description:
      'Bite-sized explainers on budgeting, emergency funds, and milestone planning to build resilient households.',
    resources: ['Interactive guides', 'Monthly webinars', 'Printable checklists'],
  },
  {
    title: 'Life Insurance Insights',
    description:
      'Understand term, whole life, and unit-linked plans to pick coverage that matches changing life stages.',
    resources: ['Needs analysis worksheets', 'Product comparisons', 'Claims preparedness tips'],
  },
  {
    title: 'Investing Fundamentals',
    description:
      'Demystifying mutual funds, bonds, and deposits with risk profiling and diversification frameworks.',
    resources: ['Risk tolerance quiz', 'Model portfolios', 'Market outlook briefs'],
  },
];

const calculators = [
  { name: 'SIP Calculator', description: 'Project long-term wealth creation with systematic investments.' },
  { name: 'Retirement Planner', description: 'Estimate retirement corpus, monthly income, and inflation impact.' },
  { name: 'Child Future Planner', description: 'Plan education milestones with cost projections and savings targets.' },
];

const FinancialKnowledge = () => {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-16">
      <section className="space-y-3 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Financial Knowledge</h1>
        <p className="text-lg text-slate-600">
          A curated knowledge base supporting clients, agents, and administrators with actionable insights.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {knowledgeSections.map((section) => (
          <div key={section.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-indigo-700">{section.title}</h2>
            <p className="mt-3 text-sm text-slate-600">{section.description}</p>
            <p className="mt-4 text-xs uppercase tracking-wide text-slate-500">Resources</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-600">
              {section.resources.map((resource) => (
                <li key={resource} className="flex gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-indigo-500" />
                  {resource}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="rounded-3xl bg-indigo-50 px-6 py-10 shadow-sm">
        <div className="md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-indigo-900">Financial Calculators Preview</h2>
            <p className="mt-2 text-sm text-indigo-800">
              Interactive calculators will soon be embedded for quick analysis and scenario planning.
            </p>
          </div>
          <p className="mt-4 max-w-md text-sm text-indigo-900 md:mt-0">
            Phase 1 presents each calculator as a guided flow with data inputs, interpretation tips, and recommended
            next steps.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {calculators.map((calc) => (
            <div key={calc.name} className="rounded-2xl border border-indigo-100 bg-white p-5 text-sm text-slate-600">
              <p className="text-base font-semibold text-indigo-700">{calc.name}</p>
              <p className="mt-2">{calc.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FinancialKnowledge;

