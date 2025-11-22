const solutionGroups = [
  {
    title: 'Business Strategies',
    description:
      'From startup protection to enterprise continuity plans, we co-create strategies that match business growth.',
    bullets: ['Risk coverage audits', 'Cash flow optimization', 'Succession & continuity planning'],
  },
  {
    title: 'Educational & Retirement Planning',
    description:
      'Goal-based plans that combine systematic investment strategies with insurance to secure future milestones.',
    bullets: ['SIP & goal calculators', 'Tax aligned investments', 'Retirement income projections'],
  },
  {
    title: 'Estate & Legacy Planning',
    description:
      'Holistic support that aligns wills, trusts, and asset transfers with family values and compliance requirements.',
    bullets: ['Estate documentation', 'Inheritance mapping', 'Cross-border advisory network'],
  },
];

const testimonials = [
  {
    name: 'Rohit & Ananya',
    role: 'Young Professionals',
    quote:
      'Hello Future helped us balance our wedding, home purchase, and retirement savings without compromising lifestyle.',
  },
  {
    name: 'S. Iyer',
    role: 'SME Owner',
    quote: 'They brought structure to our employee insurance program and guided us through responsible business lending.',
  },
];

const ClientSolutions = () => {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-16">
      <section className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Client Solutions</h1>
        <p className="text-lg text-slate-600">
          Digital-first journeys supported by expert advisors who create clarity, confidence, and measurable outcomes.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {solutionGroups.map((group) => (
          <div key={group.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-indigo-700">{group.title}</h2>
            <p className="mt-3 text-sm text-slate-600">{group.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {group.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-indigo-500" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="rounded-3xl bg-indigo-50 px-6 py-10 shadow-sm">
        <h2 className="text-2xl font-semibold text-indigo-900">Success Stories</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="rounded-2xl border border-indigo-100 bg-white p-6 shadow">
              <p className="text-sm italic text-slate-700">“{testimonial.quote}”</p>
              <p className="mt-4 text-sm font-semibold text-indigo-600">
                {testimonial.name} • {testimonial.role}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ClientSolutions;

