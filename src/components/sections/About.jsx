import { FadeIn } from "@/components/ui/fade-in";
import { MapPin, Mail, Link } from "lucide-react";

export function About() {
  const stats = [
    { label: "Projects Built", value: "3" },
    { label: "Certificate",    value: "1" },
    { label: "Years Study",    value: "4" },
    { label: "Curiosity",      value: "∞" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-card/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground">
              <span className="text-primary mr-2">01.</span>About Me
            </h2>
            <div className="h-px flex-1 bg-border/50" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Avatar */}
          <FadeIn direction="right" className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative w-64 h-64 md:w-80 md:h-80 group">
              <div className="absolute inset-0 rounded-full border-2 border-primary/30 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
              <div className="absolute inset-0 w-full h-full rounded-full bg-linear-to-tr from-primary to-accent flex items-center justify-center z-10 shadow-xl">
                <span className="text-7xl font-bold text-white font-mono opacity-90 select-none">SY</span>
              </div>
            </div>
          </FadeIn>

          {/* Content */}
          <div className="lg:col-span-8 space-y-8">
            <FadeIn direction="left" delay={0.1}>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Hello! My name is Sachin Yadav. I'm an aspiring Full Stack Developer passionate
                about solving real-world problems through technology. I have hands-on experience
                in both front-end and back-end web development, building practical solutions from
                scratch during my B.Tech studies at Sunderdeep Engineering College.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {stats.map((stat, i) => (
                  <div key={i} className="p-4 rounded-lg bg-background border border-border flex flex-col items-center text-center">
                    <span className="text-3xl font-mono font-bold text-primary mb-1">{stat.value}</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Contact row */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 text-sm text-foreground/80 font-mono border-t border-b border-border/50 py-4 mb-10">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-primary" />
                  <span>Ghaziabad, UP, India</span>
                </div>
                <div className="hidden sm:block text-border">|</div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-primary" />
                  <a href="mailto:sachuyadav1734@gmail.com" className="hover:text-primary transition-colors">
                    sachuyadav1734@gmail.com
                  </a>
                </div>
                <div className="hidden sm:block text-border">|</div>
                <div className="flex items-center gap-2">
                  <Link size={16} className="text-primary" />
                  <a href="https://www.linkedin.com/in/sachin-yadav-225930230" target="_blank" rel="noreferrer"
                    className="hover:text-primary transition-colors">
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Tech badges */}
              <div>
                <p className="font-mono text-sm text-muted-foreground mb-3">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  {["HTML", "CSS", "JavaScript", "Bootstrap", "React", "Python", "Django", "SQL"].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-secondary/10 text-secondary-foreground border border-border rounded-full text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}