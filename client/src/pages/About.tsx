const milestones = [
  { year: '2015', detail: 'Founded with a mission to simplify financial decisions for emerging families.' },
  { year: '2018', detail: 'Expanded to nationwide advisory with 100+ trained financial coaches.' },
  { year: '2022', detail: 'Launched hybrid advisory combining digital tools with human expertise.' },
  { year: '2025', detail: 'Building Hello Future platform to unify client, agent, and admin journeys.' },
];

const About = () => {
  return (
    <div className="mx-auto max-w-5xl space-y-14 px-4 py-16">
      <section className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Our Story</h1>
        <p className="text-lg text-slate-600">
          Hello Future Financial Advisory began with the belief that every family deserves access to unbiased, practical,
          and culturally relevant financial guidance. We connect aspirations with smart planning tools and compassionate
          experts.
        </p>
      </section>
      <section className="grid gap-6 rounded-3xl bg-white p-8 shadow-sm md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-indigo-700">Events & Community</h2>
          <p className="text-sm text-slate-600">
            From financial literacy camps in Bengaluru to retirement readiness workshops in Delhi, we have impacted over
            10,000 individuals through hands-on learning experiences.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-indigo-700">Faces of Hello Future</h2>
          <p className="text-sm text-slate-600">
            Our advisory team blends CFP professionals, insurance specialists, and technology strategists. Together, we
            ensure every recommendation is personalized, compliant, and future-ready.
          </p>
        </div>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Milestones</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {milestones.map((item) => (
            <div key={item.year} className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
              <p className="text-sm font-semibold text-indigo-700">{item.year}</p>
              <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;

