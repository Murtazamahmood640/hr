import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { solutions } from '../data/data';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

export default function Solutions() {
  const { id } = useParams();
  const solution = solutions.find(s => s.id === id);

  if (!solution) return <Navigate to="/" replace />;

  const otherSolutions = solutions.filter(s => s.id !== id);

  return (
    <div className="min-h-screen pt-24 pb-24">
      {/* Hero */}
      <section className="relative py-20 grid-bg overflow-hidden">
        <div className="orb orb-1 absolute -top-10 left-1/4 opacity-30" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="text-5xl mb-4">{solution.icon}</motion.p>
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Solutions for {solution.name}</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-extrabold mb-4">
              {solution.headline}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-zinc-400 text-xl max-w-2xl mx-auto mb-8">
              {solution.description}
            </motion.p>
            <motion.div variants={fadeUp} className="flex gap-3 justify-center">
              <Link to="/contact" className="btn-primary"><span>Start Free Trial</span><ArrowRight size={16} /></Link>
              <Link to="/book-demo" className="btn-secondary">Book Demo</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-center mb-10">
            Why <span className="gradient-text">{solution.name}</span> Choose ByThawkHR
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-4">
            {solution.benefits.map(b => (
              <motion.div key={b} variants={fadeUp} className="glass rounded-xl p-5 border border-white/5 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-purple-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={12} className="text-purple-400" />
                </div>
                <p className="text-zinc-300">{b}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Recommended Modules */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="glass-purple rounded-3xl p-10 border border-purple-400/20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-center mb-4">
              Recommended <span className="gradient-text-purple">Module Stack</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-zinc-400 text-center mb-8">
              The perfect combination for {solution.name.toLowerCase()}.
            </motion.p>
            <div className="flex flex-wrap gap-3 justify-center">
              {solution.modules.map(m => (
                <Link
                  key={m}
                  to={`/modules/${m.toLowerCase()}`}
                  className="flex items-center gap-2 glass px-4 py-2 rounded-full border border-purple-400/20 text-sm text-purple-400 hover:bg-purple-400/10 transition-colors"
                >
                  <Check size={14} />
                  {m}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Solutions */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="text-2xl font-extrabold text-center mb-8">
            Other <span className="gradient-text">Solutions</span>
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-4">
            {otherSolutions.map(s => (
              <motion.div key={s.id} variants={fadeUp} className="module-card glass rounded-xl p-5 border border-white/5 text-center">
                <p className="text-3xl mb-2">{s.icon}</p>
                <h3 className="font-bold text-white mb-1">{s.name}</h3>
                <p className="text-zinc-500 text-sm mb-4">{s.description}</p>
                <Link to={`/solutions/${s.id}`} className="text-purple-400 text-sm flex items-center gap-1 justify-center hover:gap-2 transition-all">
                  Learn more <ArrowRight size={12} />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6">
        <div className="glass-purple rounded-3xl p-10 border border-purple-400/20 text-center glow-purple">
          <h2 className="text-3xl font-extrabold mb-3">
            Ready for <span className="gradient-text-purple">{solution.name}</span>?
          </h2>
          <p className="text-zinc-400 mb-6">Start free or book a demo to see how ByThawkHR fits your team.</p>
          <div className="flex gap-3 justify-center">
            <Link to="/contact" className="btn-primary"><span>Start Free Trial</span><ArrowRight size={16} /></Link>
            <Link to="/book-demo" className="btn-secondary">Book Demo</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
