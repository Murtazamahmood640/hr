import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

const faqCategories = [
  {
    category: 'Getting Started',
    questions: [
      { q: 'What is ByThawkHR?', a: 'ByThawkHR is a modular workforce management platform. Think of it as a workforce operating system where you enable only the modules your team needs — People, Projects, Payroll, Desk, and more.' },
      { q: 'How do I start a free trial?', a: 'Click "Start Free Trial" anywhere on the site, create your organization account, and you\'ll have full access to all modules for 14 days. No credit card required.' },
      { q: 'Do I need technical knowledge to set up ByThawkHR?', a: 'Not at all. Setup takes under 10 minutes. Our onboarding wizard walks you through everything step by step.' },
      { q: 'Can I import my existing employee data?', a: 'Yes! We support CSV imports and offer integrations with most common HR systems to migrate your existing data.' },
    ],
  },
  {
    category: 'Pricing & Plans',
    questions: [
      { q: 'How does pricing work?', a: 'We charge per user per month based on your plan. You can upgrade or downgrade at any time. Plans start at $3/user/month.' },
      { q: 'Can I pay annually?', a: 'Yes! Annual billing saves you 20% compared to monthly billing.' },
      { q: 'Do I pay for modules I don\'t use?', a: 'No. Our modular pricing means you only pay for modules you\'ve enabled. Disable a module to stop paying for it.' },
      { q: 'What\'s included in the free trial?', a: 'The free trial includes full access to all modules for 14 days with no restrictions. No credit card required.' },
    ],
  },
  {
    category: 'Security & Privacy',
    questions: [
      { q: 'Is my data secure?', a: 'Absolutely. We use AES-256 encryption at rest and TLS 1.3 in transit. Our infrastructure is hosted on SOC-2 certified cloud providers.' },
      { q: 'Is ByThawkHR GDPR compliant?', a: 'Yes. We are fully GDPR compliant. You can request data exports or deletion at any time.' },
      { q: 'Who can see our data?', a: 'Only your organization\'s users can see your data. Each company has a fully isolated, multi-tenant environment.' },
    ],
  },
  {
    category: 'Technical',
    questions: [
      { q: 'Is there a mobile app?', a: 'A Flutter mobile app is currently in development and coming soon. The web app is fully responsive and mobile-optimized.' },
      { q: 'Does it work offline?', a: 'The web app requires an internet connection. Offline support is planned for the mobile app.' },
      { q: 'What integrations are available?', a: 'We currently integrate with Slack, Google Workspace, Zoom, and major biometric devices. More integrations are being added regularly.' },
    ],
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggle = (key: string) => {
    setOpenItems(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  return (
    <div className="min-h-screen pt-24 pb-24">
      <section className="relative py-16 grid-bg overflow-hidden">
        <div className="orb orb-1 absolute -top-10 left-1/2 -translate-x-1/2 opacity-30" />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">FAQ</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl font-extrabold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-zinc-400 text-lg">
              Everything you need to know about ByThawkHR. Can't find an answer? <a href="mailto:hello@bythawkhr.com" className="text-purple-400 hover:underline">Ask us directly.</a>
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-12">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          {faqCategories.map((cat) => (
            <motion.div key={cat.category} variants={fadeUp} className="mb-10">
              <h2 className="text-lg font-bold text-purple-400 mb-4 uppercase tracking-wider text-sm">{cat.category}</h2>
              <div className="flex flex-col gap-2">
                {cat.questions.map((item, i) => {
                  const key = `${cat.category}-${i}`;
                  const isOpen = openItems.includes(key);
                  return (
                    <div key={key} className="glass rounded-xl border border-white/5 overflow-hidden">
                      <button
                        onClick={() => toggle(key)}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/2 transition-colors"
                      >
                        <span className="font-medium text-white text-sm">{item.q}</span>
                        {isOpen
                          ? <ChevronUp size={16} className="text-purple-400 flex-shrink-0" />
                          : <ChevronDown size={16} className="text-zinc-500 flex-shrink-0" />
                        }
                      </button>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          className="px-5 pb-5"
                        >
                          <p className="text-zinc-400 text-sm leading-relaxed">{item.a}</p>
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="glass-purple rounded-3xl p-8 border border-purple-400/20 text-center">
          <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
          <p className="text-zinc-400 text-sm mb-4">Our team is happy to help. Book a 30-minute demo or send us a message.</p>
          <div className="flex gap-3 justify-center">
            <a href="/book-demo" className="btn-primary text-sm"><span>Book Demo</span></a>
            <a href="/contact" className="btn-secondary text-sm">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
