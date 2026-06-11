import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const moduleLinks = [
  { to: '/modules/people', label: 'People' },
  { to: '/modules/projects', label: 'Projects' },
  { to: '/modules/desk', label: 'Desk' },
  { to: '/modules/payroll', label: 'Payroll' },
  { to: '/modules/recruit', label: 'Recruit' },
  { to: '/modules/cliq', label: 'Cliq' },
  { to: '/modules/analytics', label: 'Analytics' },
];

const solutionLinks = [
  { to: '/solutions/agencies', label: 'Agencies' },
  { to: '/solutions/software-houses', label: 'Software Houses' },
  { to: '/solutions/startups', label: 'Startups' },
  { to: '/solutions/remote-teams', label: 'Remote Teams' },
];

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modulesOpen, setModulesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setModulesOpen(false);
    setSolutionsOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-[#030303] text-white">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#030303]/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center glow-purple-sm">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              By<span className="text-purple-400">Thawk</span>HR
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {/* Modules Dropdown */}
            <div className="relative" onMouseEnter={() => setModulesOpen(true)} onMouseLeave={() => setModulesOpen(false)}>
              <button className="nav-link flex items-center gap-1">
                Modules <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {modulesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-8 left-1/2 -translate-x-1/2 glass rounded-xl p-2 min-w-[180px] border border-white/10"
                  >
                    <Link to="/modules" className="block px-4 py-2 text-sm text-purple-400 font-semibold hover:bg-white/5 rounded-lg">All Modules</Link>
                    <div className="section-divider my-1" />
                    {moduleLinks.map(l => (
                      <Link key={l.to} to={l.to} className="block px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        {l.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Solutions Dropdown */}
            <div className="relative" onMouseEnter={() => setSolutionsOpen(true)} onMouseLeave={() => setSolutionsOpen(false)}>
              <button className="nav-link flex items-center gap-1">
                Solutions <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {solutionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-8 left-1/2 -translate-x-1/2 glass rounded-xl p-2 min-w-[180px] border border-white/10"
                  >
                    {solutionLinks.map(l => (
                      <Link key={l.to} to={l.to} className="block px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        {l.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/pricing" className="nav-link">Pricing</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/blog" className="nav-link">Blog</Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="nav-link text-sm">Log in</Link>
            <Link to="/book-demo" className="btn-secondary text-sm py-2 px-4">Book Demo</Link>
            <Link to="/contact" className="btn-primary text-sm py-2 px-4">
              <span>Start Free Trial</span>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-zinc-400 hover:text-white">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/5 bg-[#030303]/95 backdrop-blur-xl"
            >
              <nav className="px-6 py-4 flex flex-col gap-1">
                <Link to="/modules" className="py-2 text-zinc-300 hover:text-white font-semibold">Modules</Link>
                {moduleLinks.map(l => (
                  <Link key={l.to} to={l.to} className="py-1 pl-4 text-sm text-zinc-400 hover:text-white">{l.label}</Link>
                ))}
                <div className="section-divider my-2" />
                <p className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">Solutions</p>
                {solutionLinks.map(l => (
                  <Link key={l.to} to={l.to} className="py-1 pl-4 text-sm text-zinc-400 hover:text-white">{l.label}</Link>
                ))}
                <div className="section-divider my-2" />
                <Link to="/pricing" className="py-2 text-zinc-300 hover:text-white">Pricing</Link>
                <Link to="/about" className="py-2 text-zinc-300 hover:text-white">About</Link>
                <Link to="/blog" className="py-2 text-zinc-300 hover:text-white">Blog</Link>
                <Link to="/faq" className="py-2 text-zinc-300 hover:text-white">FAQ</Link>
                <div className="section-divider my-2" />
                <Link to="/login" className="py-2 text-zinc-300 hover:text-white">Log in</Link>
                <div className="flex flex-col gap-2 mt-2">
                  <Link to="/book-demo" className="btn-secondary w-full justify-center text-sm">Book Demo</Link>
                  <Link to="/contact" className="btn-primary w-full justify-center text-sm"><span>Start Free Trial</span></Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-24">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <div className="col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                  <Zap size={16} className="text-white" />
                </div>
                <span className="font-bold text-lg">By<span className="text-purple-400">Thawk</span>HR</span>
              </Link>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                A modular workforce operating system where every feature is an app you turn on.
              </p>
              <div className="flex gap-3 mt-4">
                <Link to="/contact" className="btn-primary text-xs py-2 px-4"><span>Start Free</span></Link>
                <Link to="/book-demo" className="btn-secondary text-xs py-2 px-4">Book Demo</Link>
              </div>
            </div>
            <div>
              <p className="text-white font-semibold text-sm mb-4">Modules</p>
              <div className="flex flex-col gap-2">
                {['People', 'Projects', 'Desk', 'Payroll', 'Recruit', 'Analytics'].map(m => (
                  <Link key={m} to={`/modules/${m.toLowerCase()}`} className="text-zinc-500 hover:text-white text-sm transition-colors">{m}</Link>
                ))}
              </div>
            </div>
            <div>
              <p className="text-white font-semibold text-sm mb-4">Solutions</p>
              <div className="flex flex-col gap-2">
                {[['Agencies', 'agencies'], ['Software Houses', 'software-houses'], ['Startups', 'startups'], ['Remote Teams', 'remote-teams']].map(([label, id]) => (
                  <Link key={id} to={`/solutions/${id}`} className="text-zinc-500 hover:text-white text-sm transition-colors">{label}</Link>
                ))}
              </div>
            </div>
            <div>
              <p className="text-white font-semibold text-sm mb-4">Company</p>
              <div className="flex flex-col gap-2">
                {[['About', '/about'], ['Pricing', '/pricing'], ['Blog', '/blog'], ['FAQ', '/faq'], ['Contact', '/contact']].map(([label, path]) => (
                  <Link key={path} to={path} className="text-zinc-500 hover:text-white text-sm transition-colors">{label}</Link>
                ))}
              </div>
            </div>
          </div>
          <div className="section-divider mt-12 mb-6" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-zinc-600 text-sm">© 2025 ByThawkHR. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-600 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-zinc-600 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-zinc-600 hover:text-white text-sm transition-colors">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
