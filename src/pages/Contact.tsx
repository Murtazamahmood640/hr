import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MessageSquare, MapPin } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-24">
      <section className="relative py-16 grid-bg overflow-hidden">
        <div className="orb orb-1 absolute -top-10 left-1/4 opacity-30" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Get In Touch</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl font-extrabold mb-4">
              Let's <span className="gradient-text">Start a Conversation</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-zinc-400 text-lg max-w-xl mx-auto">
              Ready to get started or have questions? Our team typically responds within a few hours.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="flex flex-col gap-5"
          >
            {[
              { Icon: Mail, title: 'Email Us', value: 'hello@bythawkhr.com', desc: 'For general inquiries and support' },
              { Icon: MessageSquare, title: 'Live Chat', value: 'Available in-app', desc: 'Start a conversation anytime' },
              { Icon: MapPin, title: 'Headquarters', value: 'Remote First', desc: 'Serving teams globally' },
            ].map(({ Icon, title, value, desc }) => (
              <motion.div key={title} variants={fadeUp} className="glass rounded-2xl p-5 border border-white/5 flex gap-4">
                <div className="w-10 h-10 rounded-xl glass-purple border border-purple-400/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-purple-400" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{title}</p>
                  <p className="text-purple-400 text-sm">{value}</p>
                  <p className="text-zinc-500 text-xs">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 glass rounded-2xl p-8 border border-white/5"
          >
            {submitted ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-zinc-400">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h2 className="text-xl font-bold mb-2">Send Us a Message</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-zinc-400 mb-1 block">Full Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      type="text"
                      placeholder="John Smith"
                      className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-zinc-400 mb-1 block">Work Email</label>
                    <input
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      type="email"
                      placeholder="john@company.com"
                      className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-1 block">Company</label>
                  <input
                    value={form.company}
                    onChange={e => setForm({ ...form, company: e.target.value })}
                    type="text"
                    placeholder="Acme Corp"
                    className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-1 block">Message</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your team and what you're looking for..."
                    rows={5}
                    className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary justify-center">
                  <span>Send Message</span>
                  <Send size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
