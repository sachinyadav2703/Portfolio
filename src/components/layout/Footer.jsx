import { Mail, ChevronUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <div className="font-mono font-bold text-xl text-foreground mb-1">
              SY<span className="text-primary">_</span>
            </div>
            <p className="text-muted-foreground font-mono text-sm">
              Full Stack Developer
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              {/* <Github size={18} /> */}
              <span className="text-sm font-bold">Git</span>
            </a>

            <a
              href="https://www.linkedin.com/in/sachin-yadav-225930230"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              {/* Replaced Linkedin icon */}
              <span className="text-sm font-bold">in</span>
            </a>

            <a
              href="mailto:sachuyadav1734@gmail.com"
              className="w-10 h-10 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 text-sm font-mono text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronUp size={16} /> Back to top
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border/40 text-center font-mono text-xs text-muted-foreground">
          <p>Made with ☕ and code by Sachin Yadav</p>
          <p className="mt-1">
            &copy; {new Date().getFullYear()}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}