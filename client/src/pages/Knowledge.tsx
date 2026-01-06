import { useState } from 'react';

const articles = [
  {
    id: 1,
    title: 'Understanding Life Insurance: A Complete Guide',
    category: 'Insurance',
    excerpt: 'Learn about different types of life insurance policies and how to choose the right one for your family.',
    readTime: '5 min read',
    date: '2025-11-10',
    icon: '🛡️',
  },
  {
    id: 2,
    title: 'SIP vs Lump Sum: Which Investment Strategy Works Best?',
    category: 'Investments',
    excerpt: 'Compare Systematic Investment Plans with lump sum investments to make informed decisions.',
    readTime: '7 min read',
    date: '2025-11-08',
    icon: '📈',
  },
  {
    id: 3,
    title: 'Health Insurance: What You Need to Know',
    category: 'Insurance',
    excerpt: 'Essential information about health insurance coverage, premiums, and claim processes.',
    readTime: '6 min read',
    date: '2025-11-05',
    icon: '💊',
  },
  {
    id: 4,
    title: 'Retirement Planning: Start Early, Retire Comfortably',
    category: 'Planning',
    excerpt: 'Discover strategies to build a substantial retirement corpus and maintain your lifestyle.',
    readTime: '8 min read',
    date: '2025-11-03',
    icon: '🏖️',
  },
  {
    id: 5,
    title: 'Child Education Planning: Securing Your Child\'s Future',
    category: 'Planning',
    excerpt: 'Plan for your child\'s education expenses with smart investment strategies and tax benefits.',
    readTime: '6 min read',
    date: '2025-11-01',
    icon: '🎓',
  },
  {
    id: 6,
    title: 'Tax-Saving Investments: ELSS, PPF, and More',
    category: 'Investments',
    excerpt: 'Explore tax-saving investment options under Section 80C and maximize your savings.',
    readTime: '7 min read',
    date: '2025-10-28',
    icon: '💰',
  },
  {
    id: 7,
    title: 'Emergency Fund: Your Financial Safety Net',
    category: 'Financial Literacy',
    excerpt: 'Learn why an emergency fund is crucial and how to build one systematically.',
    readTime: '5 min read',
    date: '2025-10-25',
    icon: '🏦',
  },
  {
    id: 8,
    title: 'Understanding Mutual Funds: Types and Benefits',
    category: 'Investments',
    excerpt: 'A comprehensive guide to mutual funds, their types, and how they can grow your wealth.',
    readTime: '9 min read',
    date: '2025-10-22',
    icon: '📊',
  },
  {
    id: 9,
    title: 'Estate Planning: Protecting Your Legacy',
    category: 'Planning',
    excerpt: 'Ensure your assets are transferred smoothly to your heirs with proper estate planning.',
    readTime: '6 min read',
    date: '2025-10-20',
    icon: '🏠',
  },
];

const categories = ['All', 'Insurance', 'Investments', 'Planning', 'Financial Literacy'];

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Insurance':
      return 'bg-primary-100 text-primary-700';
    case 'Investments':
      return 'bg-primary-50 text-primary-700';
    case 'Planning':
      return 'bg-primary-100 text-primary-700';
    case 'Financial Literacy':
      return 'bg-primary-50 text-primary-700';
    default:
      return 'bg-slate-100 text-slate-700';
  }
};

const Knowledge = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 px-4 py-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary-400/20 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm mb-4">
            📚 Learn & Grow
          </span>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Financial Knowledge Hub</h1>
          <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
            Expand your financial literacy with expert insights, guides, and articles on insurance, investments, and planning.
          </p>
        </div>
      </section>

      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/30 scale-105'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article, index) => (
              <div
                key={article.id}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/50 ring-1 ring-slate-100 transition-all hover:shadow-2xl hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary-500 to-primary-300" />
                <div className="flex items-start justify-between mb-4">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getCategoryColor(article.category)}`}>
                    {article.category}
                  </span>
                  <span className="text-2xl">{article.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors leading-tight">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 line-clamp-3 leading-relaxed">{article.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {article.readTime}
                  </span>
                  <span>{new Date(article.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <button className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 group-hover:translate-x-1 transition-transform">
                  Read More
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="mt-12 text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-4">
                <svg className="h-8 w-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-slate-600">No articles found in this category.</p>
              <button 
                onClick={() => setSelectedCategory('All')}
                className="mt-4 text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                View all articles →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-400 to-primary-600 px-8 py-12 text-center text-white shadow-2xl shadow-primary-900/20">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary-500/20 blur-2xl" />
            </div>
            <div className="relative">
              <h2 className="text-2xl font-bold sm:text-3xl">Stay Updated</h2>
              <p className="mt-2 text-primary-100">Subscribe to our newsletter for the latest financial insights and tips.</p>
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full sm:flex-1 rounded-full border-2 border-white/30 bg-white/10 px-6 py-3 text-sm text-white placeholder-white/70 backdrop-blur-sm focus:border-white focus:outline-none"
                />
                <button className="w-full sm:w-auto rounded-full bg-white px-8 py-3 text-sm font-bold text-primary-700 shadow-lg transition-all hover:shadow-xl hover:scale-105">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Knowledge;

