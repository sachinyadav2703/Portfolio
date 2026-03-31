import { GraduationCap } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";

const education = [
  {
    degree: "Bachelor of Technology — Computer Science & Engineering",
    institution: "Sunderdeep Engineering College, AKTU Lucknow",
    board: "Dr. A.P.J. Abdul Kalam Technical University",
    date: "2021 – 2025",
    note: "Currently in final year",
  },
  {
    degree: "Intermediate (12th)",
    institution: "Jawahar Navodaya Vidyalaya",
    board: "CBSE Board",
    date: "Completed",
    note: "",
  },
  {
    degree: "High School (10th)",
    institution: "Jawahar Navodaya Vidyalaya",
    board: "CBSE Board",
    date: "Completed",
    note: "",
  },
];

export function Experience() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground">
              <span className="text-primary mr-2">04.</span>Education
            </h2>
            <div className="h-px flex-1 bg-border/50" />
          </div>
        </FadeIn>

        <div className="relative">
          <div className="absolute left-6 md:left-8 top-2 bottom-2 w-px bg-border" />

          <div className="space-y-10">
            {education.map((edu, index) => (
              <FadeIn key={index} delay={index * 0.12} direction="up">
                <div className="relative pl-16 md:pl-20">
                  <div className="absolute left-4 md:left-6 -translate-x-1/2 top-2 w-5 h-5 rounded-full bg-background border-2 border-primary z-10 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </div>

                  <div className="bg-card/50 border border-border rounded-xl p-6 hover:border-primary/30 transition-colors group">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-1">
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                        <GraduationCap size={18} className="text-muted-foreground group-hover:text-primary shrink-0" />
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-sm text-primary shrink-0 bg-primary/10 px-3 py-1 rounded-full self-start">
                        {edu.date}
                      </span>
                    </div>
                    <p className="text-foreground/80 font-medium text-sm ml-6">{edu.institution}</p>
                    <p className="text-muted-foreground font-mono text-xs ml-6 mt-0.5">{edu.board}</p>
                    {edu.note && (
                      <p className="text-primary/70 font-mono text-xs ml-6 mt-2 italic">{edu.note}</p>
                    )}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}