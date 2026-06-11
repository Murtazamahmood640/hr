import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

const posts = [
  {
    slug: 'modular-hr-future',
    category: 'Product',
    title: 'Why Modular HR Is the Future of Workforce Management',
    excerpt: 'The monolithic HR suite is dying. Here\'s why the next generation of workforce tools will be built like Lego bricks — modular, composable, and user-first.',
    date: 'June 10, 2025',
    readTime: '6 min read',
    color: '#c084fc',
  },
  {
    slug: 'remote-team-hr',
    category: 'Remote Work',
    title: '5 HR Challenges Every Remote Team Faces (And How to Solve Them)',
    excerpt: 'From timezone-aware attendance to multi-currency payroll, remote teams have unique workforce needs. Here\'s a practical playbook.',
    date: 'June 5, 2025',
    readTime: '8 min read',
    color: '#60a5fa',
  },
  {
    slug: 'startup-hr-foundation',
    category: 'Startups',
    title: 'Building Your HR Foundation as a Startup: What You Actually Need',
    excerpt: 'You don\'t need an enterprise HRMS. You need the right 3 modules, set up properly, from day one. Here\'s the minimal-viable HR stack.',
    date: 'May 28, 2025',
    readTime: '5 min read',
    color: '#34d399',
  },
  {
    slug: 'payroll-mistakes',
    category: 'Payroll',
    title: '7 Payroll Mistakes That Cost Growing Companies Thousands',
    excerpt: 'Manual payroll, disconnected attendance systems, and missing tax rules are silently costing your business. Learn how to avoid the most common errors.',
    date: 'May 20, 2025',
    readTime: '7 min read',
    color: '#fbbf24',
  },
  {
    slug: 'kanban-project-management',
    category: 'Projects',
    title: 'Kanban vs Scrum for Agency Teams: Which Works Better?',
    excerpt: 'Two popular project methodologies, one team. We break down which approach drives better outcomes for agency project management.',
    date: 'May 14, 2025',
    readTime: '6 min read',
    color: '#f87171',
  },
  {
    slug: 'attendance-tracking-evolution',
    category: 'HR Tech',
    title: 'The Evolution of Attendance Tracking: From Punch Cards to AI',
    excerpt: 'How attendance management evolved from manual registers to real-time, biometric, and AI-powered systems — and what\'s coming next.',
    date: 'May 7, 2025',
    readTime: '9 min read',
    color: '#a78bfa',
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <section className="relative py-16 grid-bg overflow-hidden">
        <div className="orb orb-1 absolute -top-10 left-1/4 opacity-30" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeUp} className="badge mb-4 mx-auto w-fit">Blog</motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl font-extrabold mb-4">
              Insights for <span className="gradient-text">Modern Teams</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-zinc-400 text-lg max-w-xl mx-auto">
              HR strategy, workforce management tips, and product updates from the ByThawkHR team.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12">
        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-purple rounded-3xl p-8 border border-purple-400/20 mb-10 group cursor-pointer hover:border-purple-400/40 transition-all"
        >
          <span className="text-xs text-purple-400 font-semibold uppercase tracking-wider">{posts[0].category} · Featured</span>
          <h2 className="text-2xl lg:text-3xl font-extrabold mt-3 mb-3 group-hover:text-purple-300 transition-colors">{posts[0].title}</h2>
          <p className="text-zinc-400 mb-4">{posts[0].excerpt}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-zinc-500 text-sm">
              <span>{posts[0].date}</span>
              <div className="flex items-center gap-1"><Clock size={12} /><span>{posts[0].readTime}</span></div>
            </div>
            <span className="text-purple-400 text-sm flex items-center gap-1 group-hover:gap-2 transition-all">Read More <ArrowRight size={14} /></span>
          </div>
        </motion.div>

        {/* Post Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {posts.slice(1).map((post) => (
            <motion.div
              key={post.slug}
              variants={fadeUp}
              className="module-card glass rounded-2xl p-6 border border-white/5 flex flex-col gap-3 cursor-pointer"
            >
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: post.color }}>{post.category}</span>
              <h3 className="font-bold text-white leading-snug">{post.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed flex-1">{post.excerpt}</p>
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <div className="flex items-center gap-3 text-zinc-600 text-xs">
                  <span>{post.date}</span>
                  <div className="flex items-center gap-1"><Clock size={11} /><span>{post.readTime}</span></div>
                </div>
                <span className="text-purple-400 text-xs flex items-center gap-1 hover:gap-2 transition-all">Read <ArrowRight size={11} /></span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass rounded-3xl p-8 border border-white/5 text-center"
        >
          <h3 className="text-2xl font-extrabold mb-2">Stay in the Loop</h3>
          <p className="text-zinc-400 mb-6">Get weekly insights on HR, workforce management, and product updates.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 glass border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-400/50 transition-colors text-sm"
            />
            <button className="btn-primary whitespace-nowrap"><span>Subscribe</span></button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
