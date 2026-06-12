"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useRef, useState } from "react";

// ─── Animated wave lines background ────────────────────────────────────────
function WaveBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let t = 0;

    function resize() {
      canvas!.width = canvas!.offsetWidth;
      canvas!.height = canvas!.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!ctx || !canvas) return;
      t += 0.008;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(59, 130, 246, ${0.06 - i * 0.01})`;
        ctx.lineWidth = 1.5;
        for (let x = 0; x <= canvas.width; x += 6) {
          const y = canvas.height * 0.6
            + Math.sin(x * 0.005 + t + i * 0.6) * (40 + i * 15)
            + Math.sin(x * 0.002 - t * 0.5 + i) * (25 + i * 8);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40" />;
}

const skillGroups = [
  { label: "Languages",      color: "#3B82F6", icon: "💻", skills: ["Python", "TypeScript", "JavaScript", "Dart", "Java", "SQL", "Bash"] },
  { label: "Frontend",       color: "#0EA5E9", icon: "🎨", skills: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "Redux"] },
  { label: "Mobile",         color: "#10B981", icon: "📱", skills: ["Flutter", "React Native", "iOS", "Android"] },
  { label: "Backend",        color: "#F59E0B", icon: "⚙️", skills: ["Django", "FastAPI", "Flask", "Node.js", "RESTful APIs", "GraphQL"] },
  { label: "Databases",      color: "#8B5CF6", icon: "🗄️", skills: ["PostgreSQL", "MySQL", "SQLite", "MsSQL", "Firebase"] },
  { label: "DevOps & Tools", color: "#EF4444", icon: "🛠️", skills: ["Git", "Docker", "Kubernetes", "AWS", "Linux", "CI/CD"] },
];

// Skill progress component
function SkillProgress({ skill, level, color }: { skill: string; level: number; color: string }) {
  const [ref, inView] = useInView({ triggerOnce: true });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (inView) {
      setTimeout(() => setWidth(level), 100);
    }
  }, [inView, level]);

  return (
    <div ref={ref} className="space-y-1">
      <div className="flex justify-between text-xs font-mono">
        <span className="text-slate-300">{skill}</span>
        <span className="text-slate-500">{level}%</span>
      </div>
      <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <motion.div 
          className="h-full rounded-full"
          style={{ width: `${width}%`, backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

const topSkills = [
  { name: "React/Next.js", level: 90, color: "#0EA5E9" },
  { name: "Flutter", level: 85, color: "#10B981" },
  { name: "Python/Django", level: 88, color: "#3B82F6" },
  { name: "TypeScript", level: 85, color: "#F59E0B" },
  { name: "FastAPI", level: 82, color: "#8B5CF6" },
  { name: "Docker", level: 75, color: "#EF4444" },
];

export function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-32 md:py-40 bg-slate-800 relative overflow-hidden">
      <WaveBg />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 via-slate-800 to-slate-900 pointer-events-none" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">

          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-12"
          >
            <span className="font-mono text-xs text-blue-400 tracking-widest">// 02</span>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
            <span className="font-mono text-xs text-slate-500 tracking-widest">SKILLS_&_EXPERTISE</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left column - Skill groups */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-10"
              >
                <h2 className="font-mono font-bold text-4xl md:text-5xl text-white tracking-tight leading-tight">
                  Tech Stack<span className="text-blue-400">.</span>
                </h2>
                <p className="mt-4 text-slate-400 text-base">
                  Tools and technologies I've mastered through real-world projects.
                </p>
              </motion.div>

              <div className="space-y-6">
                {skillGroups.map((group, groupIdx) => (
                  <motion.div
                    key={group.label}
                    initial={{ opacity: 0, x: -24 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + groupIdx * 0.08 }}
                    className="group"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg">{group.icon}</span>
                      <span className="font-mono text-xs font-semibold tracking-widest" style={{ color: group.color }}>
                        {group.label.toUpperCase()}
                      </span>
                      <div className="flex-1 h-px bg-gradient-to-r from-slate-700 to-transparent" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill, skillIdx) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={inView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ duration: 0.3, delay: 0.25 + groupIdx * 0.08 + skillIdx * 0.02 }}
                          className="px-3 py-1.5 rounded-md font-mono text-xs text-slate-300 border border-slate-700 bg-slate-800/50 hover:border-blue-500/50 hover:bg-slate-800 transition-all"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right column - Skill proficiency */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-10"
              >
                <h3 className="font-mono text-lg text-white mb-2">Core Proficiency</h3>
                <p className="text-slate-400 text-sm">Self-assessed skill levels based on production experience</p>
              </motion.div>

              <div className="space-y-4">
                {topSkills.map((skill, idx) => (
                  <SkillProgress key={skill.name} skill={skill.name} level={skill.level} color={skill.color} />
                ))}
              </div>

              {/* Learning section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-10 pt-8 border-t border-slate-700"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-xs text-emerald-400 tracking-widest">// CURRENTLY LEARNING</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Kubernetes", "Go", "GraphQL", "AWS", "Redis", "WebAssembly"].map((tech) => (
                    <motion.span 
                      key={tech} 
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1.5 rounded-md font-mono text-xs text-slate-400 border border-dashed border-slate-600 bg-slate-800/30 hover:border-blue-400/50 hover:text-blue-400 transition-all"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}