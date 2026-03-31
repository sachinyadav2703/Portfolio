import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderGit2, X } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "House Price Prediction Using Machine Learning",
    description:
      "Developed a machine learning model to estimate house prices based on key factors. Used Gradient Boosting Regression for accurate predictions and optimized features through data preprocessing. Integrated the model into a Flask-based API for seamless user interaction and real-time valuation.",
    tech: ["Python", "HTML", "CSS", "JavaScript", "Flask"],
    category: "ML",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    id: 2,
    title: "Portfolio Website",
    description:
      "Developed a responsive personal portfolio website using HTML, CSS, Bootstrap, and jQuery. Implemented interactive features like image carousel, popup gallery, and dynamic project filtering. Designed as a single-page website with sections for About, Services, Portfolio, and Contact.",
    tech: ["HTML", "CSS", "Bootstrap", "jQuery"],
    category: "Web",
    accent: "from-amber-500 to-orange-600",
  },
  {
    id: 3,
    title: "KFC Order Form Web App",
    description:
      "Created a dynamic web form to simulate a KFC-style food ordering experience. Features a responsive Bootstrap layout, JavaScript functions for meal selection and price calculation, a modal popup showing live bill summary with customer details, and a clean interactive UI with image-based meal options.",
    tech: ["HTML", "Bootstrap", "JavaScript"],
    category: "Web",
    accent: "from-blue-500 to-indigo-600",
  },
];

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  const filtered = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="py-24 relative bg-card/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-mono text-foreground">
              <span className="text-primary mr-2">03.</span>Things I've Built
            </h2>
            <div className="h-px flex-1 bg-border/50" />
          </div>
        </FadeIn>

        {/* Filter */}
        <FadeIn delay={0.15}>
          <div className="flex gap-6 mb-10 font-mono text-sm">
            {["All", "ML", "Web"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative pb-1 transition-colors duration-200 ${
                  filter === cat ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
                {filter === cat && (
                  <motion.div layoutId="filterLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.28, delay: idx * 0.08 }}
              >
                <div className="h-full rounded-xl bg-background border border-border overflow-hidden flex flex-col group hover:border-primary/40 transition-colors duration-200 shadow-sm">
                  {/* Colour bar */}
                  <div className={`h-1.5 w-full bg-linear-to-r ${project.accent}`} />

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 rounded bg-muted flex items-center justify-center text-primary">
                        <FolderGit2 size={20} />
                      </div>
                      <span className="text-xs font-mono font-bold uppercase text-muted-foreground tracking-wider px-2 py-1 bg-muted rounded">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-muted-foreground text-sm flex-1 mb-6 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="mt-auto space-y-4">
                      <div className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
                        {project.tech.map((t) => (
                          <span key={t} className="px-2 py-0.5 bg-muted rounded">{t}</span>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full font-mono text-xs"
                        onClick={() => setExpandedId(project.id)}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {expandedId !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setExpandedId(null)}
            />
            {projects.filter((p) => p.id === expandedId).map((p) => (
              <motion.div
                key="modal"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.96 }}
                className="relative w-full max-w-2xl bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-10"
              >
                <div className={`h-1.5 w-full bg-linear-to-r ${p.accent}`} />

                <button
                  onClick={() => setExpandedId(null)}
                  className="absolute top-4 right-4 p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={20} />
                </button>

                <div className="p-6 sm:p-8">
                  <span className="text-xs font-mono font-bold uppercase text-primary tracking-wider mb-2 block">
                    {p.category} Project
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-6 pr-8">{p.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-8">{p.description}</p>
                  <div>
                    <h4 className="font-mono text-sm font-bold text-foreground mb-3 border-b border-border/50 pb-2">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span key={t} className="px-3 py-1 bg-muted text-foreground rounded-md text-sm font-mono border border-border">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}