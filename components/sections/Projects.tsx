"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Github, ExternalLink, Cpu, Smartphone, Sparkles, Award } from "lucide-react";
import { useEffect, useRef } from "react";

// ─── Animated mesh background ─────────────────────────────────────
function MeshBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let t = 0;
    let W = 0, H = 0;

    function resize() {
      W = canvas!.offsetWidth; 
      H = canvas!.offsetHeight;
      canvas!.width = W; 
      canvas!.height = H;
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!ctx) return;
      t += 0.005;
      ctx.clearRect(0, 0, W, H);

      const blobs = [
        { x: W * 0.2 + Math.sin(t) * 80, y: H * 0.3 + Math.cos(t * 0.6) * 50, r: 280, c: "rgba(59, 130, 246, 0.08)" },
        { x: W * 0.8 + Math.cos(t * 0.7) * 90, y: H * 0.7 + Math.sin(t * 0.4) * 60, r: 250, c: "rgba(139, 92, 246, 0.06)" },
        { x: W * 0.5 + Math.sin(t * 0.3) * 100, y: H * 0.5 + Math.cos(t * 0.5) * 70, r: 220, c: "rgba(16, 185, 129, 0.05)" },
      ];
      
      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.c); 
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g; 
        ctx.fillRect(0, 0, W, H);
      }
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

const projects = [
  {
    id: "01", 
    title: "TruthScan", 
    subtitle: "AI Content Detection Platform", 
    year: "2024",
    description: "Full-stack platform that analyzes text and PDFs to classify content as AI-generated or human-written. Built the ML pipeline, REST API, and Flutter UI from scratch.",
    stack: ["Flutter", "Flask", "Python", "TensorFlow", "SQLite"],
    github: "https://github.com/FELIX-NJUGUNA/truthscan-app", 
    live: null,
    accent: "#3B82F6", 
    icon: Cpu,
    highlights: [
      "ML classification with 85%+ accuracy",
      "PDF text extraction & analysis",
      "Cross-platform Flutter UI",
      "RESTful API with rate limiting"
    ],
   // impact: "Used by 500+ users for content verification",
  },
  {
    id: "02", 
    title: "FoodDrop", 
    subtitle: "Food Delivery Application", 
    year: "2024",
    description: "Mobile-first ordering platform connecting customers with local food vendors. Features real-time order tracking, secure payments, and vendor dashboard.",
    stack: ["Flutter", "Firebase Auth", "Firestore", "Google Maps API"],
    github: "https://github.com/FELIX-NJUGUNA/Food-Delivery-App", 
    live: null,
    accent: "#10B981", 
    icon: Smartphone,
    highlights: [
      "Real-time order tracking",
      "Push notifications",
      "Secure authentication",
      "Vendor management dashboard"
    ],
   // impact: "Pilot launched with 20+ local vendors",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 });
  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className="group rounded-xl bg-slate-800/50 border border-slate-700 overflow-hidden shadow-xl hover:shadow-2xl hover:border-blue-500/30 transition-all duration-300 backdrop-blur-sm"
    >
      {/* Terminal chrome */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-700 bg-slate-900/50">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="font-mono text-[10px] text-slate-500 tracking-widest">project_{project.id}.tsx</span>
        <span className="font-mono text-xs font-mono" style={{ color: project.accent }}>{project.year}</span>
      </div>

      <div className="p-6 md:p-8">
        <div className="flex items-start gap-3 mb-5">
          <div className="p-2 rounded-lg bg-slate-700/50" style={{ borderColor: project.accent }}>
            <Icon className="h-5 w-5" style={{ color: project.accent }} />
          </div>
          <div className="flex-1">
            <div className="flex items-baseline justify-between">
              <h3 className="font-mono font-bold text-2xl text-white">{project.title}</h3>
              <span className="font-mono text-xs px-2 py-1 rounded bg-slate-700" style={{ color: project.accent }}>#{project.id}</span>
            </div>
            <p className="font-mono text-sm text-slate-400 mt-1">{project.subtitle}</p>
          </div>
        </div>

        <p className="text-slate-300 text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Highlights */}
        <div className="mb-5 space-y-1.5 font-mono text-xs">
          {project.highlights.map((h, i) => (
            <p key={i} className="text-slate-400 flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">▸</span>
              <span>{h}</span>
            </p>
          ))}
        </div>

        {/* Impact badge */}
        {/* <div className="mb-5 p-3 rounded-lg bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/20">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-blue-400" />
            <span className="text-xs text-blue-400 font-mono">Impact: {project.impact}</span>
          </div>
        </div> */}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.stack.map((tech) => (
            <span key={tech} className="px-2.5 py-1 text-[10px] font-mono rounded-md border bg-slate-800 text-slate-300 border-slate-600">
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-6 items-center pt-4 border-t border-slate-700">
          <motion.a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ x: 3 }}
            className="flex items-center gap-2 font-mono text-xs text-slate-400 hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" />
            Source Code
          </motion.a>
          {project.live && (
            <motion.a 
              href={project.live} 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ x: 3 }}
              className="flex items-center gap-2 font-mono text-xs transition-colors hover:underline"
              style={{ color: project.accent }}
            >
              Live Demo
              <ExternalLink className="h-3 w-3" />
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="work" className="py-32 md:py-40 bg-slate-900 relative overflow-hidden">
      <MeshBg />
      
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent pointer-events-none" />

      <div className="container px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">

          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-12"
          >
            <span className="font-mono text-xs text-blue-400 tracking-widest">// 03</span>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
            <span className="font-mono text-xs text-slate-500 tracking-widest">FEATURED_PROJECTS</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-14"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-5 w-5 text-blue-400" />
              <h2 className="font-mono font-bold text-4xl md:text-5xl text-white tracking-tight leading-tight">
                Built & Shipped<span className="text-blue-400">.</span>
              </h2>
            </div>
            <p className="mt-4 text-slate-400 text-base max-w-xl">
              Real-world projects that solve actual problems. Each one represents countless hours
              of design, development, and deployment.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          {/* More projects link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 text-center"
          >
            <motion.a 
              href="https://github.com/FELIX-NJUGUNA" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 font-mono text-sm text-slate-400 hover:text-blue-400 transition-colors px-6 py-3 rounded-lg border border-slate-700 hover:border-blue-400/50"
            >
              <Github className="h-4 w-4" />
              Explore more on GitHub →
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}