import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-blue-500 px-6 py-20 text-white shadow-xl">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2),_transparent_55%)] lg:block" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-center">
        <div className="max-w-xl space-y-6">
          <p className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-slate-100">
            Hello Future Financial Advisory Platform
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Progress with Financial Stability
          </h1>
          <p className="text-lg text-indigo-100">
            Secure your future and protect what matters most with comprehensive financial planning, expert guidance, and innovative tools designed for your success.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/client-solutions"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-slate-100 shadow-lg"
            >
              Explore HFG
            </Link>
            <Link
              to="/contact"
              className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 shadow-lg"
            >
              Connect with an Agent
            </Link>
          </div>
        </div>
        <div className="grid max-w-md gap-4 rounded-2xl bg-white/10 p-6 backdrop-blur">
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-sm font-semibold text-indigo-100">Client Onboarding</p>
            <p className="text-sm text-indigo-50">
              Seamless journey from discovery to personalized dashboards and financial roadmaps.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-sm font-semibold text-indigo-100">Agent Empowerment</p>
            <p className="text-sm text-indigo-50">
              Modern toolkit with CRM, lead management, and tailored training programs.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-sm font-semibold text-indigo-100">Knowledge Hub</p>
            <p className="text-sm text-indigo-50">
              Financial literacy, product insights, and calculators to educate every stakeholder.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

