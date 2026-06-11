import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Zap, ArrowRight } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

export default function Login() {
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 grid-bg relative overflow-hidden">
      <div className="orb orb-1 absolute top-1/4 left-1/4 opacity-20" />
      <div className="orb orb-2 absolute bottom-1/4 right-1/4 opacity-20" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="w-full max-w-md px-6 relative z-10"
      >
        {/* Logo */}
        <motion.div variants={fadeUp} className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center glow-purple-sm">
              <Zap size={20} className="text-white" />
            </div>
            <span className="font-bold text-2xl">By<span className="text-purple-400">Thawk</span>HR</span>
          </Link>
        </motion.div>

        <motion.div variants={fadeUp} className="glass rounded-3xl p-8 border border-white/10">
          <h1 className="text-2xl font-extrabold mb-1">Welcome back</h1>
          <p className="text-zinc-500 text-sm mb-6">Log in to your ByThawkHR workspace.</p>

          <form className="flex flex-col gap-4">
            <div>
              <label className="text-sm text-zinc-400 mb-1.5 block">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm text-zinc-400">Password</label>
                <a href="#" className="text-xs text-purple-400 hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full glass border border-white/10 rounded-xl px-4 py-3 pr-12 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary justify-center mt-2">
              <span>Sign In</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-zinc-500 text-sm">
              Don't have an account?{' '}
              <Link to="/contact" className="text-purple-400 hover:underline">Start free trial</Link>
            </p>
          </div>
        </motion.div>

        <motion.p variants={fadeUp} className="text-center text-zinc-600 text-xs mt-6">
          By logging in, you agree to our{' '}
          <a href="#" className="text-zinc-500 hover:text-white">Terms</a> and{' '}
          <a href="#" className="text-zinc-500 hover:text-white">Privacy Policy</a>.
        </motion.p>
      </motion.div>
    </div>
  );
}
