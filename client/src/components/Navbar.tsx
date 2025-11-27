import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/client-solutions', label: 'Client Solutions' },
  { path: '/calculators', label: 'Calculators' },
  { path: '/knowledge', label: 'Knowledge Hub' },
  { path: '/business', label: 'Business' },
  { path: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg shadow-primary-900/5' 
          : 'bg-white/80 backdrop-blur-md'
      }`}
    >
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600" />
      
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="group flex items-center gap-3">
          {/* Logo Icon */}
          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/30 transition-transform group-hover:scale-105">
              {/* House/Roof SVG */}
              <svg className="h-7 w-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            {/* Accent dot */}
            <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-accent-500 ring-2 ring-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight">
              <span className="text-primary-600">HELLO</span>{' '}
              <span className="text-primary-700">FUTURE</span>
            </span>
            <span className="text-[10px] font-medium tracking-widest text-slate-500">FINANCIAL ADVISORY</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                [
                  'relative px-4 py-2 text-sm font-medium transition-all rounded-lg',
                  isActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-slate-600 hover:text-primary-600 hover:bg-primary-50/50',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/login"
            className="group relative overflow-hidden rounded-full border-2 border-primary-600 px-5 py-2.5 text-sm font-semibold text-primary-600 transition-all hover:text-white"
          >
            <span className="absolute inset-0 bg-primary-600 translate-y-full transition-transform group-hover:translate-y-0" />
            <span className="relative">Login</span>
          </Link>
          <Link
            to="/register"
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-primary-600 to-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition-all hover:shadow-xl hover:shadow-primary-500/40"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-accent-500 to-accent-400 opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="relative flex items-center gap-2">
              Register
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition hover:bg-primary-50 hover:text-primary-600 hover:border-primary-200 lg:hidden"
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          <svg
            className={`h-6 w-6 transition-transform ${isOpen ? 'rotate-90' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
        <div className="border-t border-slate-100 bg-white/95 backdrop-blur-lg">
          <nav className="flex flex-col px-4 py-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  [
                    'rounded-xl px-4 py-3 text-sm font-medium transition-all',
                    isActive || location.pathname === item.path
                      ? 'bg-gradient-to-r from-primary-50 to-accent-50 text-primary-700 border-l-4 border-primary-500'
                      : 'text-slate-700 hover:bg-slate-50',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="rounded-full border-2 border-primary-600 px-4 py-2.5 text-center text-sm font-semibold text-primary-600 transition hover:bg-primary-50"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="rounded-full bg-gradient-to-r from-primary-600 to-primary-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg transition hover:shadow-xl"
              >
                Register
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

