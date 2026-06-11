import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Video, Check } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

const demoFeatures = [
  'Full walkthrough of all 12 modules',
  'Personalized setup for your industry',
  'Live Q&A with product experts',
  'Pricing discussion tailored to your team size',
  'Free trial setup assistance',
];

export default function BookDemo() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', team: '', modules: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-24">
      <section className="relative py-12 grid-bg overflow-hidden">
        <div className="orb orb-1 absolute -top-10 right-1/4 opacity-30" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Book a Demo</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl font-extrabold mb-4">
              See <span className="gradient-text">ByThawkHR</span> in Action
            </motion.h1>
            <motion.p variants={fadeUp} className="text-zinc-400 text-lg max-w-xl mx-auto">
              Get a personalized 30-minute demo with a product expert. We'll show you exactly what you need.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="glass-purple rounded-2xl p-6 border border-purple-400/20">
              <h3 className="font-bold text-white mb-4">What to Expect</h3>
              <div className="flex flex-col gap-3">
                {demoFeatures.map(f => (
                  <div key={f} className="flex items-start gap-2">
                    <Check size={14} className="text-purple-400 flex-shrink-0 mt-0.5" />
                    <p className="text-zinc-300 text-sm">{f}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { Icon: Calendar, text: '30-minute session' },
                { Icon: Clock, text: 'Flexible scheduling' },
                { Icon: Video, text: 'Video call via Google Meet or Zoom' },
              ].map(({ Icon, text }) => (
                <div key={text} className="glass rounded-xl p-4 border border-white/5 flex items-center gap-3">
                  <Icon size={16} className="text-purple-400" />
                  <p className="text-zinc-300 text-sm">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3 glass rounded-2xl p-8 border border-white/5"
          >
            {submitted ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-2xl font-bold mb-2">Demo Booked!</h3>
                <p className="text-zinc-400">Check your email for the confirmation and calendar invite. We'll see you soon!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h2 className="text-xl font-bold mb-1">Request a Demo</h2>
                <p className="text-zinc-500 text-sm mb-2">We'll reach out within 2 hours to confirm your slot.</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-zinc-400 mb-1 block">Full Name</label>
                    <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} type="text" placeholder="Jane Doe" className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm" />
                  </div>
                  <div>
                    <label className="text-sm text-zinc-400 mb-1 block">Work Email</label>
                    <input required value={form.email} onChange={e => setForm({...form, email: e.target.value})} type="email" placeholder="jane@company.com" className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-1 block">Company Name</label>
                  <input value={form.company} onChange={e => setForm({...form, company: e.target.value})} type="text" placeholder="Acme Corp" className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm" />
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-1 block">Team Size</label>
                  <select value={form.team} onChange={e => setForm({...form, team: e.target.value})} className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400/50 transition-colors text-sm bg-transparent">
                    <option value="" className="bg-[#030303]">Select team size...</option>
                    <option value="1-10" className="bg-[#030303]">1–10 employees</option>
                    <option value="11-50" className="bg-[#030303]">11–50 employees</option>
                    <option value="51-200" className="bg-[#030303]">51–200 employees</option>
                    <option value="201+" className="bg-[#030303]">200+ employees</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-1 block">Modules You're Interested In</label>
                  <input value={form.modules} onChange={e => setForm({...form, modules: e.target.value})} type="text" placeholder="e.g. People, Projects, Payroll" className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm" />
                </div>
                <button type="submit" className="btn-primary justify-center mt-2">
                  <span>Book My Demo</span>
                  <Calendar size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
