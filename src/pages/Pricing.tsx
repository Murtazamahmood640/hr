import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight, HelpCircle } from 'lucide-react';
import { pricingPlans } from '../data/data';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

const faqs = [
  { q: 'Is there a free trial?', a: 'Yes! Every plan includes a free 14-day trial. No credit card required.' },
  { q: 'Can I switch plans later?', a: 'Absolutely. Upgrade or downgrade at any time. Changes take effect at your next billing cycle.' },
  { q: 'What happens if I exceed my user limit?', a: 'You\'ll be notified and can upgrade your plan or add additional users at the per-user rate.' },
  { q: 'Do you offer annual billing?', a: 'Yes! Annual billing saves you up to 20% compared to monthly billing.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, bank transfers, and can issue invoices for enterprise plans.' },
  { q: 'Is there a minimum user count?', a: 'No minimum. Start with just 1 user and scale as you grow.' },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="min-h-screen pt-24 pb-24">
      {/* Hero */}
      <section className="relative py-16 grid-bg overflow-hidden">
        <div className="orb orb-1 absolute -top-10 left-1/2 -translate-x-1/2 opacity-30" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Pricing</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-extrabold mb-4">
              Simple, Transparent{' '}
              <span className="gradient-text">Pricing</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-zinc-400 text-lg max-w-xl mx-auto mb-8">
              Pay only for the modules you need. Start small, scale as you grow.
            </motion.p>

            {/* Annual toggle */}
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3">
              <span className={`text-sm font-medium ${!annual ? 'text-white' : 'text-zinc-500'}`}>Monthly</span>
              <button
                onClick={() => setAnnual(!annual)}
                className={`relative w-12 h-6 rounded-full transition-colors ${annual ? 'bg-purple-500' : 'bg-zinc-700'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${annual ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
              <span className={`text-sm font-medium ${annual ? 'text-white' : 'text-zinc-500'}`}>
                Annual <span className="text-green-400 text-xs">(Save 20%)</span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {pricingPlans.map((plan) => {
            const displayPrice = plan.price ? (annual ? Math.round(plan.price * 0.8) : plan.price) : null;
            return (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                className={`rounded-2xl p-7 border flex flex-col gap-5 relative ${
                  plan.highlighted
                    ? 'bg-purple-400/10 border-purple-400/30 glow-purple'
                    : 'glass border-white/5'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="text-xs text-purple-400 font-semibold bg-[#030303] border border-purple-400/30 px-3 py-1 rounded-full whitespace-nowrap">Most Popular</span>
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-xl text-white">{plan.name}</h3>
                  <p className="text-zinc-500 text-sm mt-1">{plan.description}</p>
                </div>

                <div>
                  {displayPrice ? (
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-extrabold text-white">${displayPrice}</span>
                      <span className="text-zinc-500 text-sm mb-1.5">/ user / mo</span>
                    </div>
                  ) : (
                    <div className="text-3xl font-extrabold text-white">Custom</div>
                  )}
                  {annual && displayPrice && (
                    <p className="text-xs text-green-400 mt-1">Billed annually</p>
                  )}
                </div>

                <div className="section-divider" />

                <ul className="flex flex-col gap-3 flex-1">
                  {plan.modules.map(m => (
                    <li key={m} className="flex items-start gap-3">
                      <Check size={15} className="text-purple-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-zinc-300">{m}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={plan.price ? '/contact' : '/contact'}
                  className={`${plan.highlighted ? 'btn-primary justify-center' : 'btn-secondary justify-center'} text-sm`}
                >
                  <span>{plan.cta}</span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Comparison Note */}
      <section className="max-w-4xl mx-auto px-6 py-4">
        <div className="glass rounded-2xl p-6 border border-white/5 text-center">
          <p className="text-zinc-400 text-sm">
            💡 All plans include: Multi-tenant security, role-based access, real-time sync, email support, and unlimited data retention.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 max-w-3xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-10">
            <h2 className="text-3xl font-extrabold">Pricing <span className="gradient-text">FAQ</span></h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-4">
            {faqs.map((f, i) => (
              <motion.div key={i} variants={fadeUp} className="glass rounded-xl p-5 border border-white/5">
                <div className="flex gap-3">
                  <HelpCircle size={16} className="text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white text-sm mb-2">{f.q}</p>
                    <p className="text-zinc-500 text-sm leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6">
        <div className="glass-purple rounded-3xl p-10 border border-purple-400/20 text-center glow-purple">
          <h2 className="text-3xl font-extrabold mb-3">
            Still Have Questions?
          </h2>
          <p className="text-zinc-400 mb-6">Talk to our team and we'll help you find the right plan for your business.</p>
          <div className="flex gap-3 justify-center">
            <Link to="/book-demo" className="btn-primary"><span>Book a Demo</span><ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn-secondary">Contact Sales</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
