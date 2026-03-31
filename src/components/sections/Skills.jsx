import { FadeIn } from "@/components/ui/fade-in";
import { LayoutTemplate, Server, Database, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: LayoutTemplate,
    colorClass: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    glowColor: "bg-emerald-500",
    skills: [
      { name: "HTML",        level: "Proficient"  },
      { name: "CSS",         level: "Proficient"  },
      { name: "JavaScript",  level: "Comfortable" },
      { name: "Bootstrap",   level: "Proficient"  },
      { name: "React",       level: "Learning"    },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    colorClass: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    glowColor: "bg-amber-500",
    skills: [
      { name: "Python", level: "Proficient"  },
      { name: "Django", level: "Comfortable" },
    ],
  },
  {
    title: "Database",
    icon: Database,
    colorClass: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    glowColor: "bg-blue-500",
    skills: [
      { name: "SQL", level: "Comfortable" },
    ],
  },
  {
    title: "Dev Tools",
    icon: Wrench,
    colorClass: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    glowColor: "bg-purple-500",
    skills: [
      { name: "VS Code",           level: "Proficient"  },
      { name: "Git",               level: "Comfortable" },
      { name: "Responsive Design", level: "Proficient"  },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground">
              <span className="text-primary mr-2">02.</span>What I Work With
            </h2>
            <div className="h-px flex-1 bg-border/50" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <FadeIn key={idx} delay={idx * 0.1} direction="up" className="h-full">
                <div className={`h-full rounded-2xl border ${category.colorClass} bg-background p-6 flex flex-col transition-all duration-300 relative overflow-hidden group hover:shadow-lg`}>
                  {/* Glow blob */}
                  <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-25 transition-opacity ${category.glowColor}`} />

                  <div className="mb-6 relative z-10">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${category.colorClass}`}>
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold font-mono">{category.title}</h3>
                  </div>

                  <div className="flex flex-col gap-3 relative z-10 flex-1">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className="text-xs uppercase tracking-wider font-mono px-2 py-1 rounded bg-muted text-muted-foreground">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Soft Skills */}
        <FadeIn delay={0.4} direction="up">
          <div className="mt-16 pt-8 border-t border-border/50">
            <h3 className="text-xl font-bold font-mono mb-6 text-center">Soft Skills</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {["Problem Solving", "Team Collaboration", "Time Management", "Critical Thinking"].map((skill) => (
                <div key={skill} className="px-4 py-2 rounded-full border border-border bg-card text-sm text-foreground/80 font-mono shadow-sm hover:border-primary/40 transition-colors">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}