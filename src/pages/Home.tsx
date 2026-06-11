import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Check, Shield, Zap, Globe, Smartphone, Lock, RefreshCw } from 'lucide-react';
import { modules, pricingPlans } from '../data/data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const painPoints = [
  { icon: '🗂️', title: 'Too Many Menus', desc: 'Navigation systems so complex, your team needs training just to find a form.' },
  { icon: '🔒', title: 'Features Nobody Uses', desc: 'Paying for 200 features when your team needs 10. Every. Single. Month.' },
  { icon: '😩', title: 'Painful Onboarding', desc: 'Weeks of setup, consultants, and configuration before you see any value.' },
  { icon: '💸', title: 'Enterprise Pricing', desc: 'Per-seat pricing that scales against you as your team grows.' },
];

const features = [
  { icon: Shield, title: 'Multi-Tenant Architecture', desc: 'Secure, isolated environments for every organization. Your data, your boundaries.' },
  { icon: Lock, title: 'Role-Based Access Control', desc: 'Granular permissions per module, per role. Full audit trail included.' },
  { icon: RefreshCw, title: 'Real-Time Sync', desc: 'Every change reflects instantly across all users, devices, and modules.' },
  { icon: Smartphone, title: 'Mobile Ready', desc: 'Flutter mobile app coming soon. Web app is fully responsive today.' },
  { icon: Zap, title: 'Modular System', desc: 'Enable or disable any module in seconds. Pay only for what you use.' },
  { icon: Globe, title: 'Enterprise Security', desc: 'AES-256 encryption, SOC-2 ready audit logs, and GDPR-compliant data handling.' },
];

const industries = [
  { emoji: '🏢', name: 'Agencies', desc: 'Project + team management', modules: ['People', 'Projects', 'Desk'], link: '/solutions/agencies' },
  { emoji: '💻', name: 'Software Houses', desc: 'Productivity & dev tracking', modules: ['Projects', 'Recruit', 'Performance'], link: '/solutions/software-houses' },
  { emoji: '🚀', name: 'Startups', desc: 'Lightweight HR system', modules: ['People', 'Payroll', 'Recruit'], link: '/solutions/startups' },
  { emoji: '🌍', name: 'Remote Teams', desc: 'Distributed workforce control', modules: ['People', 'Cliq', 'Analytics'], link: '/solutions/remote-teams' },
];

const steps = [
  { num: '01', title: 'Create Organization', desc: 'Set up your company workspace in under 2 minutes.' },
  { num: '02', title: 'Invite Employees', desc: 'Import your team via CSV or send email invitations.' },
  { num: '03', title: 'Enable Modules', desc: 'Turn on only the modules your team actually needs.' },
  { num: '04', title: 'Manage Everything', desc: 'Your entire workforce, one unified platform.' },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center pt-16 grid-bg">
        {/* Orbs */}
        <div className="orb orb-1 absolute -top-32 -left-32" />
        <div className="orb orb-2 absolute top-1/2 right-0 translate-x-1/3" />
        <div className="orb orb-2 absolute bottom-0 left-1/3" style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)' }} />

        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeUp} className="badge mb-6">
                <Zap size={12} />
                Modular Workforce OS
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.08] tracking-tight mb-6">
                Workforce Management{' '}
                <span className="gradient-text text-glow">Without The Complexity</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-lg text-zinc-400 leading-relaxed mb-8 max-w-xl">
                Manage employees, attendance, leave, projects, helpdesk, payroll, and more through modular apps built for modern teams.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">
                  <span>Start Free Trial</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/book-demo" className="btn-secondary">
                  Book Demo
                </Link>
              </motion.div>

              <motion.div variants={fadeUp} className="flex items-center gap-6 mt-8">
                {['No credit card', 'Free 14-day trial', 'Cancel anytime'].map(t => (
                  <div key={t} className="flex items-center gap-2 text-xs text-zinc-500">
                    <Check size={12} className="text-purple-400" />
                    {t}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Floating Module Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative h-[480px] hidden lg:block"
            >
              {/* Central hub */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-2xl glass-purple flex items-center justify-center glow-purple pulse-glow-animation z-10">
                <Zap size={32} className="text-purple-400" />
              </div>

              {/* Floating module cards */}
              {modules.slice(0, 6).map((mod, i) => {
                const positions = [
                  { top: '5%', left: '15%' }, { top: '5%', right: '10%' },
                  { top: '38%', left: '0%' }, { top: '38%', right: '0%' },
                  { bottom: '5%', left: '15%' }, { bottom: '5%', right: '10%' },
                ];
                const Icon = mod.icon;
                return (
                  <motion.div
                    key={mod.id}
                    className="absolute glass rounded-xl p-3 border border-white/10 flex items-center gap-3 min-w-[150px]"
                    style={positions[i]}
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${mod.color}22` }}>
                      <Icon size={16} style={{ color: mod.color }} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{mod.name}</p>
                      <p className="text-xs text-zinc-500">Active</p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-green-400 ml-auto flex-shrink-0" />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── PROBLEM ─── */}
      <section className="py-24 relative">
        <div className="section-divider mb-24" />
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">The Problem</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-extrabold">
              Most HR Software Is{' '}
              <span className="gradient-text-purple">Too Complex</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
          >
            {painPoints.map((p) => (
              <motion.div key={p.title} variants={fadeUp} className="glass rounded-2xl p-6 border border-white/5">
                <p className="text-3xl mb-3">{p.icon}</p>
                <h3 className="font-bold text-white mb-2">{p.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Solution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-purple rounded-3xl p-10 text-center border border-purple-400/20 glow-purple"
          >
            <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">The ByThawkHR Solution</p>
            <h3 className="text-3xl lg:text-4xl font-extrabold mb-4">
              Enable Only The Modules You Need
            </h3>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Start with People. Add Projects next month. Enable Payroll when you're ready. Your HR software evolves with your business — not the other way around.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── MODULE ECOSYSTEM ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Module Ecosystem</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-extrabold mb-4">
              Every Feature Is An App{' '}
              <span className="gradient-text">You Turn On</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-zinc-400 text-lg max-w-2xl mx-auto">
              12 purpose-built modules. Enable the ones you need. Upgrade when you grow.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <motion.div
                  key={mod.id}
                  variants={fadeUp}
                  className="module-card glass rounded-2xl p-5 border border-white/5 flex flex-col gap-3"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${mod.color}22` }}>
                    <Icon size={20} style={{ color: mod.color }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{mod.name}</h3>
                    <p className="text-zinc-500 text-sm mt-1 leading-relaxed">{mod.description}</p>
                  </div>
                  <Link
                    to={`/modules/${mod.id}`}
                    className="flex items-center gap-1 text-purple-400 text-sm font-medium hover:gap-2 transition-all mt-auto"
                  >
                    Learn More <ChevronRight size={14} />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link to="/modules" className="btn-secondary">
              Explore All Modules <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-24 relative">
        <div className="section-divider mb-24" />
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">How It Works</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-extrabold">
              Up and Running in{' '}
              <span className="gradient-text">Minutes</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-3xl mx-auto"
          >
            {steps.map((step, i) => (
              <div key={step.num}>
                <motion.div
                  variants={fadeUp}
                  className="flex items-start gap-6"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-xl glass-purple border border-purple-400/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-purple-400 font-bold text-sm">{step.num}</span>
                    </div>
                    {i < steps.length - 1 && <div className="step-connector mt-2" />}
                  </div>
                  <div className="pt-2 pb-10">
                    <h3 className="font-bold text-xl text-white mb-2">{step.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Platform Features</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-extrabold">
              Enterprise Power,{' '}
              <span className="gradient-text-purple">Startup Simplicity</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.title} variants={fadeUp} className="glass rounded-2xl p-6 border border-white/5 group hover:border-purple-400/20 transition-all">
                  <div className="w-10 h-10 rounded-xl glass-purple border border-purple-400/20 flex items-center justify-center mb-4 group-hover:glow-purple-sm transition-all">
                    <Icon size={20} className="text-purple-400" />
                  </div>
                  <h3 className="font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── INDUSTRIES ─── */}
      <section className="py-24">
        <div className="section-divider mb-24" />
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Solutions</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-extrabold">
              Built for Your{' '}
              <span className="gradient-text">Industry</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {industries.map((ind) => (
              <motion.div key={ind.name} variants={fadeUp} className="module-card glass rounded-2xl p-6 border border-white/5 flex flex-col gap-4">
                <p className="text-4xl">{ind.emoji}</p>
                <div>
                  <h3 className="font-bold text-white text-lg">{ind.name}</h3>
                  <p className="text-zinc-500 text-sm mt-1">{ind.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {ind.modules.map(m => (
                    <span key={m} className="text-xs text-purple-400 bg-purple-400/10 px-2 py-1 rounded-full border border-purple-400/20">{m}</span>
                  ))}
                </div>
                <Link to={ind.link} className="flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors mt-auto">
                  Learn more <ChevronRight size={14} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── PRICING PREVIEW ─── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Pricing</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-extrabold">
              Simple,{' '}
              <span className="gradient-text">Transparent Pricing</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-zinc-400 text-lg mt-4">
              Starting at $3/user. Enable modules as you grow.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
          >
            {pricingPlans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                className={`rounded-2xl p-6 border flex flex-col gap-4 ${
                  plan.highlighted
                    ? 'bg-purple-400/10 border-purple-400/30 glow-purple'
                    : 'glass border-white/5'
                }`}
              >
                {plan.highlighted && (
                  <span className="text-xs text-purple-400 font-semibold bg-purple-400/10 border border-purple-400/20 px-2 py-1 rounded-full w-fit">Most Popular</span>
                )}
                <div>
                  <h3 className="font-bold text-xl text-white">{plan.name}</h3>
                  <div className="flex items-end gap-1 mt-2">
                    {plan.price ? (
                      <>
                        <span className="text-3xl font-extrabold text-white">${plan.price}</span>
                        <span className="text-zinc-500 text-sm mb-1">/user/mo</span>
                      </>
                    ) : (
                      <span className="text-2xl font-extrabold text-white">Custom</span>
                    )}
                  </div>
                  <p className="text-zinc-500 text-sm mt-1">{plan.description}</p>
                </div>
                <ul className="flex flex-col gap-2 flex-1">
                  {plan.modules.map(m => (
                    <li key={m} className="flex items-center gap-2 text-sm text-zinc-300">
                      <Check size={14} className="text-purple-400 flex-shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
                <Link
                  to={plan.price ? '/contact' : '/contact'}
                  className={plan.highlighted ? 'btn-primary justify-center' : 'btn-secondary justify-center'}
                >
                  <span>{plan.cta}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Link to="/pricing" className="btn-secondary">
              View Full Pricing <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="glass-purple rounded-3xl p-14 border border-purple-400/20 glow-purple relative overflow-hidden">
            <div className="orb orb-1 absolute -top-20 left-1/2 -translate-x-1/2 opacity-50" />
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="relative z-10"
            >
              <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-extrabold mb-4">
                Ready To Simplify{' '}
                <span className="gradient-text">Workforce Management?</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-zinc-400 text-lg mb-8">
                Join teams using ByThawkHR to run their entire workforce from one platform.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact" className="btn-primary">
                  <span>Start Free Trial</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/book-demo" className="btn-secondary">
                  Book Demo
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
