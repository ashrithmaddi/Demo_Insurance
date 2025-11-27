const opportunityHighlights = [
  {
    title: 'Business Model',
    points: [
      'Partnership tiers for independent advisors and emerging agencies',
      'Revenue sharing across insurance, investments, and loan products',
      'Geo expansion roadmap backed by digital marketing support',
    ],
    icon: '💼',
    color: 'primary',
  },
  {
    title: 'Technology & Marketing',
    points: [
      'White-labeled microsites and CRM dashboards',
      'AI-assisted lead scoring with compliance checklists',
      'Campaign templates, social media creatives, and analytics',
    ],
    icon: '🚀',
    color: 'accent',
  },
  {
    title: 'Training & Support',
    points: [
      'Onboarding bootcamps with certification paths',
      'Weekly mentorship circles with senior advisors',
      'Knowledge base with regulatory updates and playbooks',
    ],
    icon: '🎯',
    color: 'primary',
  },
];

const agentTestimonials = [
  {
    name: 'Priya Sharma',
    role: 'Senior Advisor',
    quote:
      'The Hello Future playbooks helped me scale from 20 to 75 active clients in under a year, with consistent cross-sell outcomes.',
    avatar: 'PS',
  },
  {
    name: 'Imran Khan',
    role: 'Independent Agent',
    quote: 'Technology-first processes let me focus on relationships while the platform manages documentation and follow-ups.',
    avatar: 'IK',
  },
];

const AgentsOpportunity = () => {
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
            🌟 Career Opportunity
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Agent Opportunity</h1>
          <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
            Join a future-ready ecosystem designed to help financial agents grow sustainably with technology, mentorship, and curated financial products.
          </p>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="px-4 -mt-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-3">
            {opportunityHighlights.map((highlight) => (
              <div key={highlight.title} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className={`absolute top-0 inset-x-0 h-1 ${highlight.color === 'primary' ? 'bg-gradient-to-r from-primary-500 to-primary-600' : 'bg-gradient-to-r from-accent-500 to-accent-600'}`} />
                <div className="flex items-center gap-3 mb-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-lg ${highlight.color === 'primary' ? 'bg-gradient-to-br from-primary-500 to-primary-600 shadow-primary-500/30' : 'bg-gradient-to-br from-accent-500 to-accent-600 shadow-accent-500/30'} text-white text-xl`}>
                    {highlight.icon}
                  </div>
                  <h2 className={`text-xl font-bold ${highlight.color === 'primary' ? 'text-primary-700' : 'text-accent-700'}`}>{highlight.title}</h2>
                </div>
                <ul className="space-y-3">
                  {highlight.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-slate-600">
                      <span className={`flex h-5 w-5 mt-0.5 items-center justify-center rounded-full flex-shrink-0 ${highlight.color === 'primary' ? 'bg-primary-100' : 'bg-accent-100'}`}>
                        <svg className={`h-3 w-3 ${highlight.color === 'primary' ? 'text-primary-600' : 'text-accent-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentorship & Testimonials Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-50 via-white to-accent-50 p-8 md:p-12 ring-1 ring-primary-100">
            <div className="absolute -right-20 top-0 h-60 w-60 rounded-full bg-primary-100/50 blur-3xl" />
            <div className="absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-accent-100/50 blur-2xl" />
            
            <div className="relative">
              <div className="text-center mb-8">
                <span className="inline-block rounded-full bg-accent-100 px-4 py-1.5 text-sm font-semibold text-accent-700 mb-4">
                  🤝 Peer Learning
                </span>
                <h2 className="text-3xl font-bold text-slate-900">Mentorship & Peer Learning</h2>
                <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
                  Structured knowledge sessions, regulatory briefings, and GTM toolkits ensure every agent stays ahead of market shifts and client expectations.
                </p>
              </div>
              
              <div className="grid gap-6 md:grid-cols-2">
                {agentTestimonials.map((testimonial) => (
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

      {/* CTA Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-500 via-accent-400 to-accent-600 px-8 py-16 text-center text-white shadow-2xl shadow-accent-900/20">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary-500/20 blur-2xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-bold sm:text-4xl">Ready to Join the Team?</h2>
              <p className="mt-4 text-lg text-accent-100 max-w-2xl mx-auto">
                Take the first step towards building a rewarding career in financial advisory.
              </p>
              <a
                href="/agent"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-accent-700 shadow-xl transition-all hover:shadow-2xl hover:scale-105"
              >
                Get Started Today
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AgentsOpportunity;
