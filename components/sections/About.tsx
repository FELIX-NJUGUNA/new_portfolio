"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Target, Lightbulb, TrendingUp, Shield, Rocket, Database, Sparkles, Zap } from "lucide-react";
import { useState, useEffect } from "react";

// ─── Stats Counter ─────────────────────────────────────
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true });
  
  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = Math.ceil(target / (1200 / 16));
    const t = setInterval(() => { 
      v = Math.min(v + step, target); 
      setValue(v); 
      if (v >= target) clearInterval(t); 
    }, 16);
    return () => clearInterval(t);
  }, [inView, target]);
  
  return <span ref={ref}>{value}{suffix}</span>;
}

const problemSolvingAreas = [
  { 
    icon: Brain, 
    title: "Performance Optimization", 
    description: "Reduced API response times by 65% through query optimization and caching strategies.",
    metric: "65% faster",
    color: "#3B82F6" 
  },
  { 
    icon: Target, 
    title: "Scalability Solutions", 
    description: "Architected systems handling 10k+ concurrent users with auto-scaling and load balancing.",
    metric: "10k+ users",
    color: "#10B981" 
  },
  { 
    icon: Lightbulb, 
    title: "Technical Debt Reduction", 
    description: "Refactored legacy codebase, reducing technical debt by 40% and improving maintainability.",
    metric: "40% less debt",
    color: "#F59E0B" 
  },
  { 
    icon: TrendingUp, 
    title: "Business Impact", 
    description: "Built features that increased user engagement by 150% and reduced bounce rate by 45%.",
    metric: "150% growth",
    color: "#8B5CF6" 
  },
];

const stats = [
  { label: "Problems Solved", value: 200, suffix: "+" },
  { label: "Projects Shipped", value: 25, suffix: "+" },
  { label: "Happy Clients", value: 15, suffix: "+" },
  { label: "Performance Gain", value: 65, suffix: "%" },
];

export function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-cyan-600/5 blur-[100px]" />
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">

          {/* Section header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-blue-400"># 01</span>
              <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
              <span className="font-mono text-xs text-slate-500 tracking-widest">ABOUT_ME</span>
            </div>
          </motion.div>

          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Problem Solver Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 mb-8">
              <Zap className="h-4 w-4 text-blue-400" />
              <span className="font-mono text-sm text-blue-400">Problem Solver</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-mono font-bold text-white mb-6 leading-tight">
              I don't just write code.
              <br />
              I <span className="text-blue-400">solve problems</span> that
              <br />
              drive <span className="text-emerald-400">real results.</span>
            </h2>

            <div className="space-y-5 text-slate-300 text-base md:text-lg leading-relaxed mb-10 max-w-2xl">
              <p>
                Every line of code I write solves a specific problem. Whether it's reducing API latency 
                from 2 seconds to 200ms, handling 10,000+ concurrent users, or simplifying complex 
                business logic — I focus on measurable impact.
              </p>
        
            </div>

            {/* Principles grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { icon: Shield, text: "Production-ready", color: "text-blue-400" },
                { icon: Rocket, text: "Scalable by design", color: "text-emerald-400" },
                { icon: Database, text: "Optimized queries", color: "text-purple-400" },
                { icon: Sparkles, text: "Clean architecture", color: "text-amber-400" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                  className="flex items-center gap-2 p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-500/30 transition-all"
                >
                  <item.icon className={`h-4 w-4 ${item.color}`} />
                  <span className={`text-xs font-mono ${item.color}`}>{item.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Status badges */}
            <div className="flex flex-wrap gap-4 mb-16">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-emerald-400">ACTIVE / READY</span>
              </div>
          
            </div>
          </motion.div>

          {/* What I deliver section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-16"
          >
            <h3 className="text-2xl md:text-3xl font-mono font-bold text-white mb-3 text-center">
              What I deliver
            </h3>
            <p className="text-slate-400 text-center mb-10">Real problems, real solutions, measurable impact</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {problemSolvingAreas.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group p-6 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800/70 transition-all"
                >
                  <item.icon className="h-10 w-10 mb-4" style={{ color: item.color }} />
                  <h4 className="font-mono font-semibold text-slate-200 text-base mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-3">{item.description}</p>
                  <div className="inline-block px-2 py-1 rounded-md bg-slate-700/50 border border-slate-600 group-hover:border-blue-500/30 transition-colors">
                    <span className="text-xs font-mono font-semibold" style={{ color: item.color }}>{item.metric}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="pt-10 border-t border-slate-700 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.9 + i * 0.1 }}
                className="text-center"
              >
                <div className="font-mono font-bold text-3xl md:text-4xl text-white">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="font-mono text-xs text-slate-500 mt-2 tracking-widest">{stat.label.toUpperCase()}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-16 text-center"
          >
            <div className="inline-block p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
              <p className="font-mono text-base text-slate-300 italic">
                "I turn complex problems into elegant solutions. Let's build something that matters."
              </p>
              <div className="mt-3 flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-xs text-emerald-400">Available for challenging projects</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}