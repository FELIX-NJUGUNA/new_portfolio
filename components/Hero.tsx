import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center py-20">
      <div className="container text-center">
        <Avatar className="w-32 h-32 mx-auto mb-8">
          <AvatarImage src="/images/avatar.jpg" alt="Your Name" />
          <AvatarFallback>YN</AvatarFallback>
        </Avatar>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Your Name
          </span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-muted-foreground mb-6">
          Full Stack Developer & UI/UX Enthusiast
        </h2>
        
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
          I build exceptional digital experiences that make a difference. 
          Specialized in modern web technologies and passionate about creating 
          beautiful, functional applications.
        </p>
        
        <div className="flex gap-4 justify-center mb-8">
          <Button size="lg" asChild>
            <a href="#contact">Get in Touch</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#projects">View Projects</a>
          </Button>
        </div>
        
        <div className="flex gap-4 justify-center">
          <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="mailto:email@example.com">
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
          <Button variant="ghost" size="icon" asChild>
            <a href="#about">
              <ArrowDown className="h-6 w-6" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}