"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2, Cpu, Rocket, Users } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "5+" },
  { label: "Projects Completed", value: "30+" },
  { label: "Technologies", value: "15+" },
  { label: "Happy Clients", value: "20+" }
];

const focus = [
  {
    icon: Code2,
    title: "Frontend Architecture",
    description: "Building scalable component systems with React, Next.js, and TypeScript"
  },
  {
    icon: Cpu,
    title: "Backend Engineering",
    description: "Designing robust APIs and microservices with Node.js, Python, and Go"
  },
  {
    icon: Rocket,
    title: "Performance Optimization",
    description: "Making web applications faster, lighter, and more efficient"
  },
  {
    icon: Users,
    title: "Technical Leadership",
    description: "Mentoring developers and driving technical decisions"
  }
];

export function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-32 md:py-40">
      <div className="container px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-mono text-gray-500 dark:text-gray-400 mb-4 block">
              // ABOUT ME
            </span>
            
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                  I'm a developer who cares about the details
                </h2>
                
                <div className="space-y-6 text-gray-600 dark:text-gray-400 text-lg">
                  <p>
                    With over 5 years of experience in full-stack development, I've worked with startups and enterprises to build products that users love. My approach combines technical excellence with a deep understanding of user needs.
                  </p>
                  <p>
                    I specialize in modern JavaScript ecosystems, cloud architecture, and building teams that ship quality code. When I'm not coding, I contribute to open source and write about web development.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                {focus.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                    className="space-y-3"
                  >
                    <item.icon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 30 }}
            animate={statsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-gray-200 dark:border-gray-800"
          >
            {stats.map((stat, index) => (
              <div key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                >
                  <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm font-mono text-gray-500 dark:text-gray-400">{stat.label}</div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}