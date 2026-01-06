import { Link } from 'react-router-dom';

const Footer = () => {
  const socialLinks = [
    { name: 'Facebook', icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ), url: 'https://facebook.com/hellofuturegroup', handle: 'hellofuturegroup' },
    { name: 'Twitter', icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ), url: 'https://twitter.com/hello2future', handle: 'say hello2future' },
    { name: 'Google+', icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
      </svg>
    ), url: 'https://plus.google.com/hellofuturegroup', handle: 'hellofuturegroup' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-gradient-to-b from-white to-primary-50/30">
      {/* Decorative elements */}
      <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary-100/50 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-40 w-40 rounded-full bg-primary-200/30 blur-2xl" />
      
      <div className="relative mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-500/20">
                <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-primary-700">HELLO FUTURE</p>
                <p className="text-[10px] tracking-widest text-slate-500">FINANCIAL ADVISORY</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Empowering families and businesses with tailored financial planning for a brighter tomorrow.
            </p>
            {/* Newsletter Signup */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-slate-800 mb-2">Stay Updated</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
                />
                <button className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-primary-700 hover:shadow-lg">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Address & Contact */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Contact Us</h3>
            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-3 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600 group-hover:bg-primary-100 transition">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="leading-relaxed">
                  Chandrashekarpur,<br />
                  Bhubaneswar,<br />
                  Odisha, India
                </span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600 group-hover:bg-primary-100 transition">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <a href="https://www.hellofuturegroups.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition">
                  www.hellofuturegroups.com
                </a>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600 group-hover:bg-primary-100 transition">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a href="mailto:hello@hellofuturegroups.com" className="hover:text-primary-600 transition">
                  hello@hellofuturegroups.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { path: '/company', label: 'About Us' },
                { path: '/company#solutions', label: 'Our Solutions' },
                { path: '/company#careers', label: 'Join Our Team' },
                { path: '/calculators', label: 'Calculators' },
                { path: '/knowledge', label: 'Knowledge Hub' },
                { path: '/company#contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="group flex items-center gap-2 text-slate-600 hover:text-primary-600 transition"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-400 opacity-0 group-hover:opacity-100 transition" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Follow Us</h3>
            <div className="space-y-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-slate-600 hover:text-primary-600 transition"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-all group-hover:bg-gradient-to-br group-hover:from-primary-500 group-hover:to-primary-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary-500/20 group-hover:scale-110">
                    {social.icon}
                  </div>
                  <span className="text-sm font-medium">{social.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Disclosure & Legal */}
        <div className="mt-12 border-t border-slate-200 pt-8">
          <div className="space-y-4 text-xs text-slate-500">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="flex items-start gap-2">
                <svg className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>
                  <strong className="text-slate-700">Disclosure:</strong> The contents of this document are proprietary and confidential to Hello Future Group and may not be disclosed in whole or in part at any time, to any third party without the prior written consent of Hello Future. All investment and insurance products are subject to market risks. Please read all scheme related documents carefully before investing.
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary-500" />
                © 2011 - {new Date().getFullYear()} Hello Future Group. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-primary-600 transition">Privacy Policy</a>
                <a href="#" className="hover:text-primary-600 transition">Terms of Service</a>
                <a href="#" className="hover:text-primary-600 transition">Disclaimer</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

