import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ChevronRight, ArrowRight } from 'lucide-react';
import { modules } from '../data/data';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

const categories = ['All', 'Core HR', 'Operations', 'Productivity', 'Analytics'];

export default function Modules() {
  const [search, setSearch] = useState('');

  const filtered = modules.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 pb-24">
      {/* Hero */}
      <section className="relative pb-16 grid-bg">
        <div className="orb orb-1 absolute top-0 right-0 opacity-30" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10 pt-12">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Module Ecosystem</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-extrabold mb-4">
              Every Tool Your Team{' '}
              <span className="gradient-text">Actually Needs</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-zinc-400 text-lg max-w-2xl mx-auto mb-8">
              12 purpose-built modules. Mix and match the ones that fit your team. Enable more as you grow.
            </motion.p>

            {/* Search */}
            <motion.div variants={fadeUp} className="max-w-md mx-auto relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Search modules..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full glass border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-400/50 transition-colors"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Module Grid */}
      <section className="max-w-7xl mx-auto px-6 pt-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filtered.map((mod) => {
            const Icon = mod.icon;
            return (
              <motion.div
                key={mod.id}
                variants={fadeUp}
                className="module-card glass rounded-2xl p-6 border border-white/5 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${mod.color}22` }}>
                    <Icon size={22} style={{ color: mod.color }} />
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-400 mt-2" />
                </div>
                <div className="flex-1">
                  <h2 className="font-bold text-white text-lg">{mod.name}</h2>
                  <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{mod.description}</p>
                </div>
                <div className="flex flex-col gap-2">
                  {mod.features.slice(0, 3).map(f => (
                    <div key={f} className="flex items-center gap-2 text-xs text-zinc-500">
                      <div className="w-1 h-1 rounded-full bg-purple-400 flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
                <Link
                  to={`/modules/${mod.id}`}
                  className="btn-secondary text-sm py-2 px-4 justify-center mt-auto"
                >
                  Learn More <ChevronRight size={14} />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-zinc-500 text-lg">No modules found for "{search}"</p>
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-purple rounded-3xl p-10 border border-purple-400/20 text-center"
        >
          <h2 className="text-3xl font-extrabold mb-3">Not Sure Which Modules You Need?</h2>
          <p className="text-zinc-400 mb-6">Book a free demo and our team will help you find the perfect combination.</p>
          <div className="flex gap-3 justify-center">
            <Link to="/book-demo" className="btn-primary"><span>Book Demo</span></Link>
            <Link to="/contact" className="btn-secondary">Start Free Trial <ArrowRight size={14} /></Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
