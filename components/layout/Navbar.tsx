// Navbar.tsx
"use client";

import Link from "next/link";
import { Menu, X, Terminal } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [

  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Work", href: "#work" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Update active section based on scroll
    const sections = navItems.map(item => item.href.substring(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach(section => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled
            ? "bg-slate-900/95 backdrop-blur-md border-b border-slate-700 shadow-lg"
            : "bg-transparent"
          }`}
      >
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">

          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="Felix Njuguna — Home"
          >
            <Terminal className="h-5 w-5 text-blue-400 group-hover:scale-110 transition-transform" />
            <span className="font-mono font-semibold text-sm text-white">
              felix<span className="text-blue-400">.</span>dev
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setActive(item.name.toLowerCase())}
                className={`relative px-4 py-2 font-mono text-sm rounded-md transition-all ${active === item.name.toLowerCase()
                    ? "text-blue-400"
                    : "text-slate-400 hover:text-white"
                  }`}
              >
                {item.name}
                {active === item.name.toLowerCase() && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-blue-400 to-transparent"
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/FELIX-NJUGUNA"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-slate-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="#contact"
              className="px-5 py-2 font-mono text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-all shadow-lg shadow-blue-500/25"
            >
              Hire me →
            </a>
          </div>

          <button
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-slate-900 border-b border-slate-700 shadow-xl md:hidden"
          >
            <nav className="container px-4 py-6 flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-base text-slate-300 hover:text-blue-400 py-3 px-3 rounded-md hover:bg-slate-800 transition-colors"
                >
                  <span className="text-blue-400 mr-2 text-sm">→</span>
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 px-5 py-3 font-mono text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-all"
              >
                Hire me →
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}