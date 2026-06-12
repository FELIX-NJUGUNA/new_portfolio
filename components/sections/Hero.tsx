"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";

// ─── Particle canvas with blue theme ─────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let W = 0, H = 0;

    const FRAGMENTS = [
      "const", "=>", "async", "await", "useState", "useEffect",
      "return", "import", "export", "class", "interface", "type",
      "Flutter", "React", "Django", "FastAPI", ".tsx", ".py",
      "git push", "docker run", "</>", "{ }", "[]", "null", "true",
      "fetch()", "map()", "filter()", "reduce()", "404", "200 OK",
    ];

    const COLORS = ["#3B82F6", "#60A5FA", "#818CF8", "#93C5FD", "#2563EB"];

    interface Particle {
      x: number; y: number;
      vx: number; vy: number;
      alpha: number; fade: number;
      text: string; size: number; color: string;
    }

    const particles: Particle[] = [];
    const COUNT = 55;

    function spawn(): Particle {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25 - 0.08,
        alpha: 0,
        fade: Math.random() * 0.007 + 0.003,
        text: FRAGMENTS[Math.floor(Math.random() * FRAGMENTS.length)],
        size: Math.random() * 4 + 9,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    }

    function resize() {
      const c = canvasRef.current;
      if (!c || !ctx) return;
      W = c.offsetWidth;
      H = c.offsetHeight;
      c.width = Math.floor(W * devicePixelRatio);
      c.height = Math.floor(H * devicePixelRatio);
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < COUNT; i++) {
      const p = spawn();
      p.alpha = Math.random();
      particles.push(p);
    }

    const onMove = (e: MouseEvent | TouchEvent) => {
      const src = "touches" in e ? e.touches[0] : e;
      mouse.current = { x: src.clientX / W, y: src.clientY / H };
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });

    function draw() {
      if (!ctx) return;
      
      ctx.clearRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(59, 130, 246, 0.08)";
      ctx.lineWidth = 1;
      const GRID = 64;
      for (let x = 0; x < W; x += GRID) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += GRID) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      const mx = mouse.current.x * W;
      const my = mouse.current.y * H;

      for (const p of particles) {
        const dx = mx - p.x, dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) { p.vx -= (dx / dist) * 0.014; p.vy -= (dy / dist) * 0.014; }
        p.vx += (W / 2 - p.x) * 0.00003;
        p.vy += (H / 2 - p.y) * 0.00003;
        p.vx *= 0.98; p.vy *= 0.98;
        p.x += p.vx; p.y += p.vy;

        p.alpha += p.fade;
        if (p.alpha > 1) p.fade = -Math.abs(p.fade);
        if (p.alpha < 0) { Object.assign(p, spawn()); p.alpha = 0; p.fade = Math.abs(p.fade); }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha)) * 0.4;
        ctx.font = `${p.size}px "JetBrains Mono","Fira Code",monospace`;
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <ParticleCanvas />

      {/* Soft blue blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-indigo-600/20 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[140px]" />
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">

          {/* Greeting badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-500/20 border border-blue-400/50 mb-8 backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4 text-blue-400" />
            <span className="font-mono text-sm text-blue-300">Hi there, I'm</span>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6"
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold font-mono tracking-tight">
              <span className="text-white">Felix</span>
              <span className="text-blue-400"> Njuguna</span>
            </h1>
          </motion.div>

          {/* Typing animation - FIXED: Brighter text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <span className="text-blue-400 text-xl">✦</span>
            <TypeAnimation
              sequence={[
                'Full Stack Engineer',
                2000,
                'Flutter Developer',
                2000,
                'API Architect',
                2000,
                'Problem Solver',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-white text-xl md:text-2xl font-mono font-semibold"
            />
            <span className="w-1.5 h-6 bg-blue-400 animate-pulse rounded-sm" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Building scalable web, mobile, and backend systems with React, Flutter,
            Django, and FastAPI. Clean architecture. Real-world impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-10 flex flex-wrap gap-4 justify-center"
          >
            <a
              href="#work"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-mono text-sm font-semibold rounded-lg transition-all shadow-lg shadow-blue-600/30"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-blue-500/30 hover:border-blue-500 text-blue-400 hover:text-white font-mono text-sm font-semibold rounded-lg transition-all hover:bg-blue-500/10"
            >
              Let's Talk
            </a>
          </motion.div>

          {/* Tech stack tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-12 flex flex-wrap gap-2 justify-center"
          >
            {['React', 'Next.js', 'Flutter', 'Django', 'FastAPI', 'TypeScript'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-mono text-slate-300 bg-slate-800/50 border border-slate-700 rounded-full hover:border-blue-500/50 transition-colors"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.85 }}
            className="mt-10 flex gap-6 justify-center"
          >
            {[
              { icon: Github, href: "https://github.com/FELIX-NJUGUNA", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Mail, href: "mailto:felixnjuguna443@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-all duration-200 hover:scale-110"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] text-slate-500">SCROLL</span>
        <ArrowDown className="h-4 w-4 text-slate-500 animate-bounce" />
      </motion.div>
    </section>
  );
}