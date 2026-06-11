import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Target, Users, Globe } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

const values = [
  { icon: Zap, title: 'Radical Simplicity', desc: 'We believe powerful software should feel effortless. Every feature is designed to reduce friction, not add it.' },
  { icon: Target, title: 'Modular First', desc: 'No bloatware. We build every feature as an independent module so teams only pay for what they actually use.' },
  { icon: Users, title: 'Teams First', desc: 'We build for the people who actually use the software — employees and managers — not just procurement teams.' },
  { icon: Globe, title: 'Global by Default', desc: 'Built for distributed, multi-timezone, multi-currency teams from day one. Not bolted on later.' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <section className="relative py-20 grid-bg overflow-hidden">
        <div className="orb orb-1 absolute -top-10 right-1/4 opacity-30" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">About Us</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-extrabold mb-4">
              We're Building the{' '}
              <span className="gradient-text">Future of Work</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-zinc-400 text-xl max-w-2xl mx-auto mb-8">
              ByThawkHR started with one simple idea: HR software should feel like consumer apps — fast, intuitive, and modular.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 max-w-4xl mx-auto px-6">
        <div className="glass-purple rounded-3xl p-10 border border-purple-400/20">
          <p className="text-sm text-purple-400 font-semibold uppercase tracking-widest mb-3">Our Mission</p>
          <h2 className="text-3xl font-extrabold mb-4">
            Make Workforce Management as Simple as Turning on an App
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed">
            Legacy HR software was built for enterprises with unlimited budgets and implementation teams. We built ByThawkHR for the other 99% — startups scaling fast, agencies managing teams, software houses shipping products. We believe every company, regardless of size, deserves world-class workforce tools.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-center mb-10">
            Our <span className="gradient-text">Values</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-5">
            {values.map(v => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title} variants={fadeUp} className="glass rounded-2xl p-6 border border-white/5 flex gap-4">
                  <div className="w-10 h-10 rounded-xl glass-purple border border-purple-400/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{v.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 pt-8">
        <div className="glass-purple rounded-3xl p-10 border border-purple-400/20 text-center glow-purple">
          <h2 className="text-3xl font-extrabold mb-3">Join Our Journey</h2>
          <p className="text-zinc-400 mb-6">Start building your modern workforce platform today.</p>
          <div className="flex gap-3 justify-center">
            <Link to="/contact" className="btn-primary"><span>Start Free Trial</span><ArrowRight size={16} /></Link>
            <Link to="/book-demo" className="btn-secondary">Book Demo</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
