import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Palette, Server, Wrench, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Palette,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Python", "Java", "Express", "Django"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma"],
  },
  {
    title: "Languages",
    icon: Code,
    skills: ["JavaScript", "TypeScript", "Python", "Java", "HTML/CSS"],
  },
  {
    title: "DevOps",
    icon: Wrench,
    skills: ["Docker", "AWS", "Git", "CI/CD", "Kubernetes"],
  },
  {
    title: "Other",
    icon: Globe,
    skills: ["REST APIs", "GraphQL", "WebSockets", "Testing", "Agile"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-muted/50">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Skills & Expertise</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          I've worked with a variety of technologies and tools throughout my career.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <category.icon className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-muted-foreground">
                      • {skill}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}