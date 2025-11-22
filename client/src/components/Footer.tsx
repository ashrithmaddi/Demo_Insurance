const Footer = () => {
  const socialLinks = [
    { name: 'Facebook', icon: '📘', url: 'https://facebook.com/hellofuture' },
    { name: 'Instagram', icon: '📷', url: 'https://instagram.com/hellofuture' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/company/hellofuture' },
    { name: 'X (Twitter)', icon: '🐦', url: 'https://twitter.com/hellofuture' },
    { name: 'YouTube', icon: '📺', url: 'https://youtube.com/@hellofuture' },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <p className="text-lg font-semibold text-indigo-700">Hello Future Financial Advisory</p>
            <p className="mt-2 text-sm text-slate-600">
              Empowering families and businesses with tailored financial planning for a brighter tomorrow.
            </p>
          </div>

          {/* Address & Contact */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Contact Us</h3>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p className="flex items-start gap-2">
                <span>📍</span>
                <span>
                  123 Financial District,<br />
                  Bengaluru - 560001,<br />
                  Karnataka, India
                </span>
              </p>
              <p className="flex items-center gap-2">
                <span>☎️</span>
                <a href="tel:+919876543210" className="hover:text-indigo-600">+91-98765-43210</a>
              </p>
              <p className="flex items-center gap-2">
                <span>✉️</span>
                <a href="mailto:hello@hellofuturefin.com" className="hover:text-indigo-600">
                  hello@hellofuturefin.com
                </a>
              </p>
              <p className="mt-3">
                <a
                  href="https://maps.google.com/?q=123+Financial+District+Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-700 underline"
                >
                  View on Google Maps →
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>
                <a href="/about" className="hover:text-indigo-600">About Us</a>
              </li>
              <li>
                <a href="/client-solutions" className="hover:text-indigo-600">Client Solutions</a>
              </li>
              <li>
                <a href="/calculators" className="hover:text-indigo-600">Calculators</a>
              </li>
              <li>
                <a href="/knowledge" className="hover:text-indigo-600">Knowledge Hub</a>
              </li>
              <li>
                <a href="/contact" className="hover:text-indigo-600">Contact</a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Follow Us</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-lg transition hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-600"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Disclosure & Legal */}
        <div className="mt-8 border-t border-slate-200 pt-8">
          <div className="space-y-4 text-xs text-slate-500">
            <p>
              <strong>Disclosure:</strong> Hello Future Financial Advisory Platform is a registered financial advisory
              service. All investment and insurance products are subject to market risks. Please read all scheme related
              documents carefully before investing. Past performance is not indicative of future results.
            </p>
            <p>
              <strong>Legal:</strong> This website is for informational purposes only. The information provided should
              not be considered as financial advice. Please consult with a qualified financial advisor before making any
              investment decisions.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <p>© {new Date().getFullYear()} Hello Future Financial Advisory Platform. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
                <a href="#" className="hover:text-indigo-600">Terms of Service</a>
                <a href="#" className="hover:text-indigo-600">Disclaimer</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

