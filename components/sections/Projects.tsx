"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowUpRight, Github, ExternalLink, Award, Users, Star } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "AI-Powered Analytics Dashboard",
    year: "2024",
    description: "Real-time data visualization platform helping businesses make data-driven decisions with machine learning insights.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stack: ["Next.js", "TensorFlow.js", "D3", "PostgreSQL"],
    metrics: ["98% accuracy", "50K+ users", "Enterprise-ready"],
    github: "#",
    live: "#",
    featured: true
  },
  {
    title: "Decentralized Task Manager",
    year: "2023",
    description: "Blockchain-based collaboration tool ensuring transparency and trust in team workflows with smart contract automation.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stack: ["React", "Solidity", "IPFS", "The Graph"],
    metrics: ["100% uptime", "$2M+ secured", "Open source"],
    github: "#",
    live: "#"
  },
  {
    title: "Cloud Infrastructure CLI",
    year: "2023",
    description: "Developer tool used by 100+ companies to manage multi-cloud deployments with a single, intuitive interface.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stack: ["Go", "AWS SDK", "Kubernetes", "Terraform"],
    metrics: ["10K+ downloads", "99.9% reliability", "CNCF member"],
    github: "#",
    live: "#"
  },
  {
    title: "Open Source Contribution Guide",
    year: "2022",
    description: "Interactive platform helping 5,000+ developers make their first open source contributions confidently.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    stack: ["TypeScript", "Next.js", "GraphQL", "Prisma"],
    metrics: ["5K+ contributors", "500+ repos", "Community choice"],
    github: "#",
    live: "#"
  }
];

export function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="work" className="py-32 md:py-40 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-950">
      <div className="container px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-mono text-sm mb-4">
              // TRUSTED SOLUTIONS
            </span>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Projects I've built with{' '}
              <span className="text-blue-600 dark:text-blue-400">impact</span>
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Each project represents a commitment to quality, reliability, and user trust.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-16"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group relative grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'md:grid-flow-dense' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative overflow-hidden rounded-2xl shadow-xl ${
                  index % 2 === 1 ? 'md:col-start-2' : ''
                }`}>
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  {project.featured && (
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-yellow-500 text-white rounded-full text-sm font-medium">
                      <Star className="h-4 w-4 fill-white" />
                      Featured Project
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className={`space-y-6 ${
                  index % 2 === 1 ? 'md:col-start-1 md:text-right' : ''
                }`}>
                  <div className="space-y-2">
                    <span className="text-sm font-mono text-blue-600 dark:text-blue-400">
                      {project.year}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold">{project.title}</h3>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                    {project.description}
                  </p>

                  {/* Trust metrics */}
                  <div className="flex flex-wrap gap-3">
                    {project.metrics.map((metric, i) => (
                      <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-sm">
                        <Award className="h-4 w-4" />
                        {metric}
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className={`flex flex-wrap gap-2 ${
                    index % 2 === 1 ? 'md:justify-end' : ''
                  }`}>
                    {project.stack.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className={`flex gap-4 ${
                    index % 2 === 1 ? 'md:justify-end' : ''
                  }`}>
                    <a href={project.github} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                      <Github className="h-5 w-5" />
                      Code
                    </a>
                    <a href={project.live} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                      Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}