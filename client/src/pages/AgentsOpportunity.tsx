const opportunityHighlights = [
  {
    title: 'Business Model',
    points: [
      'Partnership tiers for independent advisors and emerging agencies',
      'Revenue sharing across insurance, investments, and loan products',
      'Geo expansion roadmap backed by digital marketing support',
    ],
  },
  {
    title: 'Technology & Marketing',
    points: [
      'White-labeled microsites and CRM dashboards',
      'AI-assisted lead scoring with compliance checklists',
      'Campaign templates, social media creatives, and analytics',
    ],
  },
  {
    title: 'Training & Support',
    points: [
      'Onboarding bootcamps with certification paths',
      'Weekly mentorship circles with senior advisors',
      'Knowledge base with regulatory updates and playbooks',
    ],
  },
];

const agentTestimonials = [
  {
    name: 'Priya Sharma',
    quote:
      'The Hello Future playbooks helped me scale from 20 to 75 active clients in under a year, with consistent cross-sell outcomes.',
  },
  {
    name: 'Imran Khan',
    quote: 'Technology-first processes let me focus on relationships while the platform manages documentation and follow-ups.',
  },
];

const AgentsOpportunity = () => {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-16">
      <section className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Agent Opportunity</h1>
        <p className="text-lg text-slate-600">
          Join a future-ready ecosystem designed to help financial agents grow sustainably with technology, mentorship,
          and curated financial products.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {opportunityHighlights.map((highlight) => (
          <div key={highlight.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-indigo-700">{highlight.title}</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {highlight.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-indigo-500" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="rounded-3xl bg-indigo-50 px-6 py-10 shadow-sm">
        <h2 className="text-2xl font-semibold text-indigo-900">Mentorship & Peer Learning</h2>
        <p className="mt-3 text-sm text-indigo-900">
          Structured knowledge sessions, regulatory briefings, and GTM toolkits ensure every agent stays ahead of market
          shifts and client expectations.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {agentTestimonials.map((testimonial) => (
            <div key={testimonial.name} className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
              <p className="text-sm italic text-slate-700">“{testimonial.quote}”</p>
              <p className="mt-4 text-sm font-semibold text-indigo-600">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AgentsOpportunity;

