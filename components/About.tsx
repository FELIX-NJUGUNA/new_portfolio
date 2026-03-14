import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Who am I?</h3>
            <p className="text-muted-foreground mb-4">
              I'm a passionate full-stack developer with 5+ years of experience creating 
              web applications that solve real-world problems. I love working with modern 
              technologies and am always eager to learn new things.
            </p>
            <p className="text-muted-foreground mb-6">
              When I'm not coding, you can find me reading tech blogs, contributing to 
              open source, or exploring new technologies.
            </p>
            
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">React</Badge>
              <Badge variant="secondary">Next.js</Badge>
              <Badge variant="secondary">TypeScript</Badge>
              <Badge variant="secondary">Node.js</Badge>
              <Badge variant="secondary">Python</Badge>
              <Badge variant="secondary">Tailwind CSS</Badge>
            </div>
          </div>
          
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-medium">Name:</span>
                  <span className="text-muted-foreground">Your Name</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Location:</span>
                  <span className="text-muted-foreground">San Francisco, CA</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Experience:</span>
                  <span className="text-muted-foreground">5+ Years</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Email:</span>
                  <span className="text-muted-foreground">email@example.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Availability:</span>
                  <span className="text-green-600">Open to work</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}