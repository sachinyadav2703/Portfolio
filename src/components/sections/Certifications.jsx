import { Award, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative bg-card/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground">
              <span className="text-primary mr-2">05.</span>Certifications
            </h2>
            <div className="h-px flex-1 bg-border/50" />
          </div>
        </FadeIn>

        <div className="flex justify-center">
          <FadeIn direction="up" className="w-full max-w-2xl">
            <div className="relative group">
              <div className="absolute -inset-px bg-linear-to-r from-primary to-accent rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

              <div className="relative bg-background border border-border rounded-2xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
                
                <div className="w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center shrink-0 text-primary">
                  <Award size={42} />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <span className="text-xs font-mono text-primary uppercase tracking-widest mb-2 block">
                    Professional Certificate
                  </span>

                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    Python Full Stack Developer
                  </h3>

                  <div className="flex flex-col md:flex-row items-center md:items-start gap-2 text-muted-foreground font-mono text-sm mb-5">
                    <span className="bg-muted px-3 py-1 rounded border border-border">
                      Ducat Institute
                    </span>
                    <span className="hidden md:inline text-border">·</span>
                    <span>Noida, India</span>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed max-w-lg mb-6">
                    Comprehensive training program covering both front-end and back-end web
                    development technologies with a strong focus on Python, Django, and related
                    full-stack frameworks.
                  </p>

                  <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-mono hover:border-primary hover:text-primary transition-colors">
                    View Certificate <ExternalLink size={14} />
                  </button>
                </div>

              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}