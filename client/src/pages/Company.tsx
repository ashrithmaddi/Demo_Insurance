import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';

// Stats data
const stats = [
  { value: '10,000+', label: 'Families Served', icon: '👨‍👩‍👧‍👦' },
  { value: '100+', label: 'Expert Advisors', icon: '🎯' },
  { value: '15+', label: 'Cities Covered', icon: '🏙️' },
  { value: '₹500Cr+', label: 'Assets Managed', icon: '💰' },
];

// Milestones data
const milestones = [
  { year: '2011', detail: 'Founded with a mission to simplify financial decisions for emerging families.', icon: '🚀', color: 'primary' },
  { year: '2015', detail: 'Expanded to nationwide advisory with 50+ trained financial coaches.', icon: '📈', color: 'primary' },
  { year: '2018', detail: 'Crossed 5,000+ families milestone with hybrid digital-human advisory.', icon: '💡', color: 'primary' },
  { year: '2022', detail: 'Launched Hello Future platform to unify client, agent, and admin journeys.', icon: '🎯', color: 'primary' },
];

// Solutions data
const solutionGroups = [
  {
    title: 'Business Strategies',
    description: 'From startup protection to enterprise continuity plans, we co-create strategies that match business growth.',
    bullets: ['Risk coverage audits', 'Cash flow optimization', 'Succession & continuity planning'],
    icon: '💼',
    color: 'primary',
  },
  {
    title: 'Educational & Retirement',
    description: 'Goal-based plans combining systematic investment strategies with insurance to secure future milestones.',
    bullets: ['SIP & goal calculators', 'Tax aligned investments', 'Retirement income projections'],
    icon: '📚',
    color: 'primary',
  },
  {
    title: 'Estate & Legacy Planning',
    description: 'Holistic support aligning wills, trusts, and asset transfers with family values and compliance.',
    bullets: ['Estate documentation', 'Inheritance mapping', 'Cross-border advisory'],
    icon: '🏠',
    color: 'primary',
  },
  {
    title: 'Personal Insurance',
    description: 'Comprehensive life, health, and asset protection tailored to your unique life stage and goals.',
    bullets: ['Term & whole life plans', 'Health coverage analysis', 'Asset protection strategies'],
    icon: '🛡️',
    color: 'primary',
  },
];

// Agent benefits data
const agentBenefits = [
  {
    title: 'Comprehensive Training',
    description: 'Access industry-leading training programs, product knowledge, and sales techniques.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Competitive Commissions',
    description: 'Earn attractive commissions on insurance, mutual funds, and financial products.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Digital Tools & CRM',
    description: 'Leverage modern CRM, lead management, and marketing tools to grow efficiently.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Dedicated Support',
    description: 'Personal relationship manager and 24/7 backend support for your queries.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

// Testimonials data
const testimonials = [
  {
    name: 'Rohit & Ananya Sharma',
    role: 'Young Professionals, Bangalore',
    quote: 'Hello Future helped us balance our wedding, home purchase, and retirement savings without compromising our lifestyle. Their approach is truly personalized!',
    avatar: 'RS',
    rating: 5,
  },
  {
    name: 'S. Iyer',
    role: 'SME Owner, Chennai',
    quote: 'They brought structure to our employee insurance program and guided us through responsible business lending. Highly recommended for business owners.',
    avatar: 'SI',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Senior Agent, Delhi',
    quote: 'Joining HFG transformed my career. The training and support helped me build a client base of over 500 families in just two years.',
    avatar: 'PS',
    rating: 5,
  },
];

// Team members
const teamMembers = [
  { name: 'Leadership Team', count: '10+', description: 'Years of combined experience' },
  { name: 'CFP Professionals', count: '25+', description: 'Certified financial planners' },
  { name: 'Insurance Specialists', count: '40+', description: 'Licensed advisors' },
  { name: 'Tech Team', count: '15+', description: 'Digital innovation experts' },
];

const Company = () => {
  const [activeTab, setActiveTab] = useState<'about' | 'solutions' | 'careers' | 'contact'>('about');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    type: 'client',
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(`Thanks ${formState.name}! We will get back to you shortly.`);
    setFormState({ name: '', email: '', phone: '', message: '', type: 'client' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pb-20">
      {/* Mega Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary-400/20 blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-primary-300/15 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-white/5 blur-3xl" />
          
          {/* Floating particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute h-2 w-2 rounded-full bg-white/20"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center">
          <div className="mb-6 flex justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm border border-white/20">
              <span className="h-2 w-2 rounded-full bg-primary-300 animate-pulse" />
              Trusted Since 2011
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/20 px-4 py-2 text-sm font-medium text-primary-100 backdrop-blur-sm border border-primary-400/30">
              ⭐ 4.9/5 Rating
            </span>
          </div>

          <h1 className="text-5xl font-bold text-white sm:text-6xl lg:text-7xl leading-tight">
            Building{' '}
            <span className="relative">
              <span className="relative z-10 bg-gradient-to-r from-primary-300 to-primary-400 bg-clip-text text-transparent">
                Financial Futures
              </span>
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary-500/40" viewBox="0 0 200 12" preserveAspectRatio="none">
                <path d="M0 9c40-6 60-6 100 0s60 6 100 0" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </span>
            <br />
            <span className="text-primary-100">Together</span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl text-primary-100 leading-relaxed">
            Hello Future Financial Advisory combines cutting-edge technology with compassionate expertise 
            to help families and businesses achieve their financial dreams across India.
          </p>

          {/* Quick Navigation Tabs */}
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {[
              { id: 'about', label: 'Our Story', icon: '📖' },
              { id: 'solutions', label: 'Solutions', icon: '💡' },
              { id: 'careers', label: 'Join Us', icon: '🚀' },
              { id: 'contact', label: 'Contact', icon: '📬' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as typeof activeTab);
                  scrollToSection(tab.id);
                }}
                className={`group relative overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-primary-700 shadow-xl shadow-white/20'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                }`}
              >
                <span className="relative flex items-center gap-2">
                  <span>{tab.icon}</span>
                  {tab.label}
                </span>
              </button>
            ))}
          </div>

          {/* Stats Row */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm p-6 border border-white/20 transition-all hover:bg-white/20 hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-primary-400 to-primary-200 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-3xl mb-2">{stat.icon}</div>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-primary-200 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary-700 to-transparent opacity-10" />
        
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-primary-100 px-5 py-2 text-sm font-semibold text-primary-700 mb-4">
              Our Story
            </span>
            <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl">
              A Legacy of{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                Trust & Excellence
              </span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              Since 2011, we've been on a mission to make financial planning accessible, 
              understandable, and actionable for every Indian family and business.
            </p>
          </div>

          {/* Mission & Vision Cards */}
          <div className="grid gap-8 lg:grid-cols-2 mb-20">
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-700 p-10 text-white shadow-2xl shadow-primary-900/20">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary-400/20 blur-3xl transition-transform group-hover:scale-150" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-primary-100 leading-relaxed text-lg">
                  To empower every Indian family with personalized financial guidance, combining 
                  cutting-edge technology with human expertise to create lasting prosperity and peace of mind.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 to-primary-600 p-10 text-white shadow-2xl shadow-primary-900/20">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary-500/20 blur-3xl transition-transform group-hover:scale-150" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-primary-100 leading-relaxed text-lg">
                  To become India's most trusted financial advisory platform, where every 
                  interaction builds confidence, every plan builds wealth, and every family builds their future.
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-slate-900 text-center mb-12">Our Journey</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 via-primary-300 to-primary-600 transform -translate-x-1/2 hidden lg:block" />
              
              <div className="grid gap-8 lg:gap-0">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`relative lg:flex ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                  >
                    <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                      <div className={`group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:-translate-y-1 hover:shadow-2xl ${index % 2 === 0 ? '' : ''}`}>
                        <div className={`absolute top-0 ${index % 2 === 0 ? 'right-0' : 'left-0'} h-full w-1 bg-gradient-to-b from-primary-500 to-primary-600`} />
                        <div className={`flex items-start gap-4 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-3xl transition-transform group-hover:scale-110">
                            {milestone.icon}
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-primary-600">
                              {milestone.year}
                            </p>
                            <p className="mt-2 text-slate-600 leading-relaxed">{milestone.detail}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Center dot */}
                    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden lg:block">
                      <div className="h-5 w-5 rounded-full bg-primary-500 ring-4 ring-white shadow-lg" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Team Grid */}
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-10 md:p-14">
            <div className="text-center mb-12">
              <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-primary-300 mb-4">
                Our Team
              </span>
              <h3 className="text-3xl font-bold text-white">The Faces Behind Hello Future</h3>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="group relative overflow-hidden rounded-2xl bg-white/5 p-6 backdrop-blur-sm border border-white/10 transition-all hover:bg-white/10 hover:border-primary-400/30"
                >
                  <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-primary-400 to-primary-200 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <p className="text-4xl font-bold bg-gradient-to-r from-primary-400 to-primary-200 bg-clip-text text-transparent">
                    {member.count}
                  </p>
                  <p className="text-lg font-semibold text-white mt-2">{member.name}</p>
                  <p className="text-sm text-slate-400 mt-1">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-primary-100 px-5 py-2 text-sm font-semibold text-primary-700 mb-4">
              Our Solutions
            </span>
            <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl">
              Tailored for{' '}
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                Your Success
              </span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              Digital-first journeys supported by expert advisors who create clarity, confidence, and measurable outcomes.
            </p>
          </div>

          {/* Solutions Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-20">
            {solutionGroups.map((group) => (
              <div
                key={group.title}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/30 ring-1 ring-slate-100 transition-all hover:shadow-xl hover:-translate-y-1 border border-slate-100"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 text-white shadow-md transition-transform group-hover:scale-110 text-2xl">
                  {group.icon}
                </div>

                <h3 className="text-lg font-bold mb-2 text-primary-700">
                  {group.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">{group.description}</p>
                
                <ul className="space-y-2">
                  {group.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-3 text-sm text-slate-600">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-100 flex-shrink-0">
                        <svg className="h-2.5 w-2.5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

          {/* Testimonials */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-50 via-white to-primary-50 p-10 md:p-14 ring-1 ring-primary-100">
            <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-primary-100/50 blur-3xl" />
            <div className="absolute -left-40 bottom-0 h-60 w-60 rounded-full bg-primary-100/40 blur-3xl" />
            
            <div className="relative">
              <div className="text-center mb-12">
                <span className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary-700 shadow-sm mb-4">
                  Success Stories
                </span>
                <h3 className="text-3xl font-bold text-slate-900">What Our Clients Say</h3>
              </div>
              
              <div className="grid gap-6 md:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.name}
                    className="relative rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/30 ring-1 ring-slate-100 transition-all hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div className="absolute -top-3 -right-3 flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-lg text-primary-300">⭐</span>
                      ))}
                    </div>
                    <svg className="absolute top-4 left-4 h-8 w-8 text-primary-100" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <div className="pt-8">
                      <p className="text-slate-600 italic leading-relaxed">"{testimonial.quote}"</p>
                      <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-100">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white font-bold">
                          {testimonial.avatar}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{testimonial.name}</p>
                          <p className="text-xs text-primary-600">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Careers / Join Us Section */}
      <section id="careers" className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-primary-100 px-5 py-2 text-sm font-semibold text-primary-700 mb-4">
              Career Opportunities
            </span>
            <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl">
              Build Your{' '}
              <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                Dream Career
              </span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              Join Hello Future Financial Advisory as an agent and build a rewarding career in financial services.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
            {agentBenefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/30 ring-1 ring-slate-100 transition-all hover:shadow-xl hover:-translate-y-1 border border-slate-100"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-500 text-white shadow-md transition-transform group-hover:scale-110">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-primary-700">{benefit.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* CTA Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-400 to-primary-600 px-8 py-16 text-center text-white shadow-2xl shadow-primary-900/20">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary-500/20 blur-2xl" />
              {/* Decorative shapes */}
              <svg className="absolute right-10 top-10 h-20 w-20 text-white/10" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              <svg className="absolute left-20 bottom-10 h-16 w-16 text-white/10" viewBox="0 0 100 100">
                <rect x="20" y="20" width="60" height="60" stroke="currentColor" strokeWidth="2" fill="none" transform="rotate(45 50 50)" />
              </svg>
            </div>
            <div className="relative">
              <h2 className="text-3xl font-bold sm:text-4xl">Ready to Transform Your Career?</h2>
              <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
                Join thousands of successful agents who are building thriving businesses with Hello Future.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to="/agent"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-primary-700 shadow-xl transition-all hover:shadow-2xl hover:scale-105"
                >
                  Access Agent Portal
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  to="/register"
                  className="rounded-full border-2 border-white/50 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white"
                >
                  Register Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <span className="inline-block rounded-full bg-primary-100 px-5 py-2 text-sm font-semibold text-primary-700 mb-4">
              Get In Touch
            </span>
            <h2 className="text-4xl font-bold text-slate-900 sm:text-5xl">
              Let's Start a{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                Conversation
              </span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              Whether you're a client, prospect, or agent partner, we're here to answer questions and co-create solutions.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-5 lg:items-start">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="relative overflow-hidden rounded-3xl bg-white p-8 md:p-10 shadow-2xl shadow-slate-200/50 ring-1 ring-slate-100">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-primary-500 via-primary-300 to-primary-600" />
                
                <h3 className="text-2xl font-bold text-slate-900 mb-8">Send us a message</h3>

                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">I am a</label>
                    <div className="mt-3 grid grid-cols-4 gap-2">
                      {['client', 'agent', 'admin', 'partner'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormState((prev) => ({ ...prev, type }))}
                          className={[
                            'rounded-xl px-4 py-3 text-sm font-medium capitalize transition-all',
                            formState.type === type
                              ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/30'
                              : 'bg-slate-100 text-slate-600 hover:bg-primary-50 hover:text-primary-600',
                          ].join(' ')}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700" htmlFor="name">
                      Full Name
                    </label>
                    <input
                      id="name"
                      required
                      placeholder="John Doe"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-5 py-4 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
                      value={formState.name}
                      onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="text-sm font-semibold text-slate-700" htmlFor="email">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-5 py-4 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
                        value={formState.email}
                        onChange={(event) => setFormState((prev) => ({ ...prev, email: event.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-slate-700" htmlFor="phone">
                        Phone
                      </label>
                      <input
                        id="phone"
                        placeholder="+91 98765 43210"
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-5 py-4 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
                        value={formState.phone}
                        onChange={(event) => setFormState((prev) => ({ ...prev, phone: event.target.value }))}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700" htmlFor="message">
                      How can we help?
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Tell us about your financial goals..."
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-5 py-4 text-sm transition-all focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
                      value={formState.message}
                      onChange={(event) => setFormState((prev) => ({ ...prev, message: event.target.value }))}
                    />
                  </div>

                  <button
                    type="submit"
                    className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-primary-500/30 transition-all hover:shadow-xl hover:shadow-primary-500/40"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-300 opacity-0 transition-opacity group-hover:opacity-100" />
                    <span className="relative flex items-center justify-center gap-2">
                      Submit Inquiry
                      <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-700 p-8 text-white shadow-2xl shadow-primary-900/20">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary-400/20 blur-2xl" />
                <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-white/10 blur-xl" />
                <div className="relative">
                  <h3 className="text-xl font-bold mb-6">Head Office</h3>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-lg">Chandrashekarpur</p>
                        <p className="text-primary-100">Bhubaneswar, Odisha, India</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                      </div>
                      <a href="https://www.hellofuturegroups.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-100 transition font-medium">
                        www.hellofuturegroups.com
                      </a>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="font-medium">hello@hellofuturegroups.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Stay Connected</h3>
                <ul className="space-y-3">
                  {[
                    { icon: '🔗', text: 'Follow us on LinkedIn, Facebook, Instagram' },
                    { icon: '📧', text: 'Monthly Thought Leadership Newsletter' },
                    { icon: '🎥', text: 'Quarterly Economic Outlook Webinars' },
                  ].map((item) => (
                    <li key={item.text} className="flex items-center gap-3 text-sm text-slate-600">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-lg">
                        {item.icon}
                      </span>
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100/50 p-6 ring-1 ring-primary-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500 text-white shadow-lg shadow-primary-500/30">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-primary-800 text-lg">Quick Response</h3>
                </div>
                <p className="text-sm text-primary-700 leading-relaxed">
                  We typically respond within 24 hours during business days. For urgent queries, call us directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;
