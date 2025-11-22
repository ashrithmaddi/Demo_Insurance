import { useState } from 'react';

const articles = [
  {
    id: 1,
    title: 'Understanding Life Insurance: A Complete Guide',
    category: 'Insurance',
    excerpt: 'Learn about different types of life insurance policies and how to choose the right one for your family.',
    readTime: '5 min read',
    date: '2025-11-10',
  },
  {
    id: 2,
    title: 'SIP vs Lump Sum: Which Investment Strategy Works Best?',
    category: 'Investments',
    excerpt: 'Compare Systematic Investment Plans with lump sum investments to make informed decisions.',
    readTime: '7 min read',
    date: '2025-11-08',
  },
  {
    id: 3,
    title: 'Health Insurance: What You Need to Know',
    category: 'Insurance',
    excerpt: 'Essential information about health insurance coverage, premiums, and claim processes.',
    readTime: '6 min read',
    date: '2025-11-05',
  },
  {
    id: 4,
    title: 'Retirement Planning: Start Early, Retire Comfortably',
    category: 'Planning',
    excerpt: 'Discover strategies to build a substantial retirement corpus and maintain your lifestyle.',
    readTime: '8 min read',
    date: '2025-11-03',
  },
  {
    id: 5,
    title: 'Child Education Planning: Securing Your Child\'s Future',
    category: 'Planning',
    excerpt: 'Plan for your child\'s education expenses with smart investment strategies and tax benefits.',
    readTime: '6 min read',
    date: '2025-11-01',
  },
  {
    id: 6,
    title: 'Tax-Saving Investments: ELSS, PPF, and More',
    category: 'Investments',
    excerpt: 'Explore tax-saving investment options under Section 80C and maximize your savings.',
    readTime: '7 min read',
    date: '2025-10-28',
  },
  {
    id: 7,
    title: 'Emergency Fund: Your Financial Safety Net',
    category: 'Financial Literacy',
    excerpt: 'Learn why an emergency fund is crucial and how to build one systematically.',
    readTime: '5 min read',
    date: '2025-10-25',
  },
  {
    id: 8,
    title: 'Understanding Mutual Funds: Types and Benefits',
    category: 'Investments',
    excerpt: 'A comprehensive guide to mutual funds, their types, and how they can grow your wealth.',
    readTime: '9 min read',
    date: '2025-10-22',
  },
  {
    id: 9,
    title: 'Estate Planning: Protecting Your Legacy',
    category: 'Planning',
    excerpt: 'Ensure your assets are transferred smoothly to your heirs with proper estate planning.',
    readTime: '6 min read',
    date: '2025-10-20',
  },
];

const categories = ['All', 'Insurance', 'Investments', 'Planning', 'Financial Literacy'];

const Knowledge = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  return (
    <div className="space-y-16 pb-16 pt-10">
      <section className="px-4">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Financial Knowledge Hub</h1>
            <p className="mt-4 text-lg text-slate-600">
              Expand your financial literacy with expert insights, guides, and articles on insurance, investments, and planning.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-6 py-2 text-sm font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-3 inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {article.category}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 group-hover:text-indigo-600">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 line-clamp-3">{article.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{article.readTime}</span>
                  <span>{new Date(article.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <button className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                  Read More →
                </button>
              </div>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="mt-12 text-center">
              <p className="text-slate-600">No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Knowledge;

