"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs, 
  SiPython, SiGo, SiGraphql, SiDocker, SiKubernetes,
  SiPostgresql, SiMongodb, SiRedis, SiPrisma, SiSupabase,
  SiThreedotjs, SiRedux, SiTerraform, SiGithubactions
} from "react-icons/si";
import { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";

interface Skill {
  name: string;
  icon: IconType;
  color: string;
  level: "expert" | "advanced" | "intermediate";
}

const skillCategories: {
  category: string;
  skills: Skill[];
}[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB", level: "expert" },
      { name: "Next.js", icon: SiNextdotjs, color: "#000000", level: "expert" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6", level: "expert" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4", level: "expert" },
      { name: "Three.js", icon: SiThreedotjs, color: "#000000", level: "advanced" },
      { name: "Redux", icon: SiRedux, color: "#764ABC", level: "advanced" },
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933", level: "expert" },
      { name: "Python", icon: SiPython, color: "#3776AB", level: "expert" },
      { name: "Go", icon: SiGo, color: "#00ADD8", level: "advanced" },
      { name: "GraphQL", icon: SiGraphql, color: "#E10098", level: "advanced" },
    ]
  },
  {
    category: "DevOps & Cloud",
    skills: [
      { name: "AWS", icon: FaAws, color: "#FF9900", level: "expert" },
      { name: "Docker", icon: SiDocker, color: "#2496ED", level: "expert" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5", level: "advanced" },
      { name: "Terraform", icon: SiTerraform, color: "#7B42BC", level: "advanced" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF", level: "advanced" },
    ]
  },
  {
    category: "Database",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", level: "expert" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248", level: "expert" },
      { name: "Redis", icon: SiRedis, color: "#DC382D", level: "advanced" },
      { name: "Prisma", icon: SiPrisma, color: "#2D3748", level: "advanced" },
      { name: "Supabase", icon: SiSupabase, color: "#3ECF8E", level: "intermediate" },
    ]
  }
];

const levelColors = {
  expert: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  advanced: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  intermediate: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
};

export function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-32 md:py-40">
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
              // TECHNICAL EXPERTISE
            </span>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Tools I master to build{' '}
              <span className="text-blue-600 dark:text-blue-400">trustworthy</span> solutions
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Each technology is carefully chosen for reliability, performance, and scalability.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 gap-8"
          >
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                variants={itemVariants}
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-800"
              >
                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                  {category.category}
                </h3>
                
                <div className="space-y-6">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <skill.icon 
                            className="h-6 w-6" 
                            style={{ color: skill.color }}
                          />
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full font-mono ${levelColors[skill.level]}`}>
                          {skill.level}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: skill.level === "expert" ? "90%" : skill.level === "advanced" ? "75%" : "60%" } : {}}
                          transition={{ duration: 1, delay: 0.5 + categoryIndex * 0.1 }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mt-12"
          >
            <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-mono">
              ⚡ 5+ Years Experience
            </div>
            <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-mono">
              🏆 30+ Projects Delivered
            </div>
            <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-mono">
              🔒 Enterprise Security
            </div>
            <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-mono">
              🌍 99.9% Uptime Guarantee
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}