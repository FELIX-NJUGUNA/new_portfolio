"use client";

import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Phone, Github, Linkedin, ArrowRight, Send, Calendar } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Animated background — particles ──────────────────────────────────
function AnimatedBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let particles: Array<{ x: number; y: number; radius: number; alpha: number; velocity: { x: number; y: number } }> = [];
    let W = 0, H = 0;

    function resize() {
      W = canvas!.offsetWidth;
      H = canvas!.offsetHeight;
      canvas!.width = W;
      canvas!.height = H;
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < 50; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          radius: Math.random() * 2,
          alpha: Math.random() * 0.3,
          velocity: { x: (Math.random() - 0.5) * 0.3, y: (Math.random() - 0.5) * 0.3 }
        });
      }
    }

    resize();
    initParticles();
    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      
      for (let p of particles) {
        p.x += p.velocity.x;
        p.y += p.velocity.y;
        
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${p.alpha})`;
        ctx.fill();
      }
      
      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

export function Contact() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });
      alert("Thanks for reaching out! I'll get back to you soon.");
    }, 1500);
  };

  const contactItems = [
    { icon: Mail,    label: "Email",    value: "felixnjuguna443@gmail.com", href: "mailto:felixnjuguna443@gmail.com", color: "#3B82F6" },
    { icon: Phone,   label: "Phone",    value: "+254 745 618 114",           href: "tel:+254745618114", color: "#10B981" },
    { icon: MapPin,  label: "Location", value: "Naivasha, Kenya 🇰🇪",        href: null, color: "#F59E0B" },
  ];

  const socialLinks = [
    { icon: Github,   label: "GitHub",   href: "https://github.com/FELIX-NJUGUNA", color: "#FFFFFF" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com", color: "#0A66C2" },
  ];

  return (
    <section id="contact" className="relative py-32 md:py-40 bg-gradient-to-b from-slate-800 to-slate-900 overflow-hidden">
      <AnimatedBg />
      
      {/* Animated gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-blue-600/10 blur-[150px] pointer-events-none animate-pulse" />

      <div className="container px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">

          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-12"
          >
            <span className="font-mono text-xs text-blue-400 tracking-widest">// 04</span>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
            <span className="font-mono text-xs text-slate-500 tracking-widest">GET_IN_TOUCH</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left column - Text & Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: 0.1 }}
              >
                <h2 className="font-mono font-bold text-4xl md:text-5xl text-white tracking-tight leading-tight">
                  Let's build
                  <br />
                  <span className="text-blue-400">something great</span> together.
                </h2>
                <p className="mt-6 text-slate-300 text-base leading-relaxed">
                  I'm currently open for freelance projects, internships, and full-time opportunities.
                  Whether you have a specific project in mind or just want to chat about tech, I'd love to hear from you.
                </p>
                
                {/* Availability badge */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-xs text-emerald-400">Available for work</span>
                  </div>
                  <div className="w-px h-4 bg-slate-700" />
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3 w-3 text-blue-400" />
                    <span className="font-mono text-xs text-slate-400">Response within 24h</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-10 grid gap-4"
              >
                {contactItems.map(({ icon: Icon, label, value, href, color }, idx) => (
                  <div key={label} className="group p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-500/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-slate-700/50">
                        <Icon className="h-5 w-5" style={{ color }} />
                      </div>
                      <div className="flex-1">
                        <p className="font-mono text-[10px] text-slate-500 tracking-widest mb-1">{label}</p>
                        {href ? (
                          <a href={href} className="font-mono text-sm text-slate-300 hover:text-blue-400 transition-colors">
                            {value}
                          </a>
                        ) : (
                          <span className="font-mono text-sm text-slate-300">{value}</span>
                        )}
                      </div>
                      {href && (
                        <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-8 flex gap-4"
              >
                {socialLinks.map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 hover:border-blue-500/30 transition-all"
                  >
                    <Icon className="h-4 w-4" style={{ color }} />
                    <span className="font-mono text-xs text-slate-400">{label}</span>
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Right column - Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-mono text-xs text-slate-400 mb-2">NAME</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block font-mono text-xs text-slate-400 mb-2">EMAIL</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block font-mono text-xs text-slate-400 mb-2">MESSAGE</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>
                
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 font-mono font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all shadow-lg shadow-blue-500/25 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>

          
        </div>
      </div>
    </section>
  );
}