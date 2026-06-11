import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { modules } from '../data/data';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

export default function ModuleDetail() {
  const { id } = useParams();
  const mod = modules.find(m => m.id === id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!mod) return <Navigate to="/modules" replace />;

  const Icon = mod.icon;
  const otherModules = modules.filter(m => m.id !== id).slice(0, 4);

  return (
    <div className="min-h-screen pt-24 pb-24">
      {/* Hero */}
      <section className="relative py-20 grid-bg overflow-hidden">
        <div className="orb orb-1 absolute -top-20 left-1/4 opacity-20" style={{ background: `radial-gradient(circle, ${mod.color}33 0%, transparent 70%)` }} />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `${mod.color}22` }}>
                <Icon size={32} style={{ color: mod.color }} />
              </div>
            </motion.div>
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">{mod.name} Module</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-extrabold mb-4">
              {mod.tagline}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-zinc-400 text-xl max-w-2xl mx-auto mb-8">
              {mod.description}
            </motion.p>
            <motion.div variants={fadeUp} className="flex gap-3 justify-center">
              <Link to="/contact" className="btn-primary"><span>Start Free Trial</span><ArrowRight size={16} /></Link>
              <Link to="/book-demo" className="btn-secondary">Book Demo</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* UI Preview Placeholder */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl border border-white/10 overflow-hidden"
          >
            <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <div className="ml-4 flex-1 glass rounded px-3 py-1 text-xs text-zinc-500">app.bythawkhr.com/{mod.id}</div>
            </div>
            <div
              className="h-64 lg:h-80 flex items-center justify-center relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${mod.color}08, transparent)` }}
            >
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: `${mod.color}22` }}>
                  <Icon size={40} style={{ color: mod.color }} />
                </div>
                <p className="text-zinc-500 text-sm">{mod.name} Dashboard Preview</p>
              </div>
              {/* Decorative floating elements */}
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="absolute glass rounded-xl p-3 border border-white/10 text-xs text-zinc-400"
                  style={{
                    top: `${20 + i * 25}%`,
                    left: i % 2 === 0 ? '5%' : 'auto',
                    right: i % 2 !== 0 ? '5%' : 'auto',
                  }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {mod.features[i]}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold mb-8 text-center">
              What's <span className="gradient-text">Included</span>
            </motion.h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mod.features.map(f => (
                <motion.div key={f} variants={fadeUp} className="glass rounded-xl p-4 border border-white/5 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${mod.color}22` }}>
                    <Check size={12} style={{ color: mod.color }} />
                  </div>
                  <p className="text-sm text-zinc-300">{f}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="glass-purple rounded-3xl p-10 border border-purple-400/20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.h2 variants={fadeUp} className="text-3xl font-extrabold mb-8 text-center">
                Key <span className="gradient-text-purple">Benefits</span>
              </motion.h2>
              <div className="grid md:grid-cols-2 gap-4">
                {mod.benefits.map(b => (
                  <motion.div key={b} variants={fadeUp} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} className="text-purple-400" />
                    </div>
                    <p className="text-zinc-300">{b}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold mb-8 text-center">
              Who Uses <span className="gradient-text">{mod.name}</span>?
            </motion.h2>
            <div className="grid md:grid-cols-3 gap-4">
              {mod.useCases.map(u => (
                <motion.div key={u.title} variants={fadeUp} className="glass rounded-2xl p-6 border border-white/5">
                  <h3 className="font-bold text-white mb-2">{u.title}</h3>
                  <p className="text-zinc-500 text-sm">{u.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold mb-8 text-center">
              Frequently Asked <span className="gradient-text">Questions</span>
            </motion.h2>
            <div className="flex flex-col gap-3">
              {mod.faq.map((item, i) => (
                <motion.div key={i} variants={fadeUp} className="glass rounded-xl border border-white/5 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-medium text-white">{item.q}</span>
                    {openFaq === i ? <ChevronUp size={16} className="text-purple-400 flex-shrink-0" /> : <ChevronDown size={16} className="text-zinc-500 flex-shrink-0" />}
                  </button>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      className="px-5 pb-5"
                    >
                      <p className="text-zinc-400 text-sm leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Modules */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold mb-8 text-center">
              Explore Other <span className="gradient-text">Modules</span>
            </motion.h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherModules.map(m => {
                const OtherIcon = m.icon;
                return (
                  <motion.div key={m.id} variants={fadeUp} className="module-card glass rounded-xl p-4 border border-white/5">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: `${m.color}22` }}>
                      <OtherIcon size={18} style={{ color: m.color }} />
                    </div>
                    <h3 className="font-semibold text-white mb-1">{m.name}</h3>
                    <p className="text-xs text-zinc-500 mb-3">{m.tagline}</p>
                    <Link to={`/modules/${m.id}`} className="text-purple-400 text-xs flex items-center gap-1 hover:gap-2 transition-all">
                      Learn more <ArrowRight size={12} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-6">
          <div className="glass-purple rounded-3xl p-10 border border-purple-400/20 text-center glow-purple">
            <h2 className="text-3xl font-extrabold mb-3">
              Ready to Enable <span className="gradient-text-purple">{mod.name}</span>?
            </h2>
            <p className="text-zinc-400 mb-6">Start your free trial today. No credit card required.</p>
            <div className="flex gap-3 justify-center">
              <Link to="/contact" className="btn-primary"><span>Start Free Trial</span><ArrowRight size={16} /></Link>
              <Link to="/book-demo" className="btn-secondary">Book Demo</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
