import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { ArrowRight, MapPin, Mail, Link, ExternalLink } from "lucide-react";

export function Hero() {
  const scrollToProjects = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Soft glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16 w-full py-12">

        {/* Left: Text */}
        <div className="flex-1 w-full text-left order-2 lg:order-1">

          {/* Status indicator */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
            </span>
            <span className="text-sm font-mono text-muted-foreground">Open to opportunities</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-4 leading-tight">
            Hi, I'm <span className="text-primary">Sachin</span> Yadav
          </motion.h1>

          {/* Typewriter */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl font-semibold text-muted-foreground mb-6 font-mono flex items-center gap-2 h-9">
            <span className="text-primary select-none">$</span>
            <span className="text-foreground">
              <Typewriter
                words={["Full Stack Developer","Python Developer","Django Developer","Problem Solver"]}
                loop={0} cursor cursorStyle="_" typeSpeed={65} deleteSpeed={45} delaySpeed={1400}
              />
            </span>
          </motion.div>

          {/* Summary */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base md:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Aspiring Full Stack Developer with hands-on experience in front-end and back-end web
            development. Strong foundation in HTML, CSS, JavaScript, Python, and Django.
            Committed to continuous learning and solving real-world problems through technology.
          </motion.p>

          {/* Buttons */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mb-10">
            <button onClick={scrollToProjects}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-primary text-primary-foreground font-semibold font-mono text-sm uppercase tracking-wide hover:bg-primary/90 transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 group">
              View My Work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg border border-primary text-primary font-semibold font-mono text-sm uppercase tracking-wide hover:bg-primary/10 transition-all duration-200">
              Say Hello
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.55 }}
            className="flex items-center gap-5 text-muted-foreground">
            <a href="https://www.linkedin.com/in/sachin-yadav-225930230" target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors">
              <Link size={16} /> LinkedIn
            </a>
            <span className="w-px h-4 bg-border" />
            <a href="mailto:sachuyadav1734@gmail.com"
              className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors">
              <Mail size={16} /> sachuyadav1734@gmail.com
            </a>
          </motion.div>
        </div>

        {/* Right: Profile Card */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="shrink-0 w-full max-w-xs order-1 lg:order-2 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-linear-to-tr from-primary/30 to-accent/20 blur-2xl" />
            <div className="relative bg-card border border-border rounded-2xl p-8 shadow-xl w-72 text-center">
              {/* Avatar */}
              <div className="relative mx-auto mb-5 w-28 h-28">
                <div className="absolute inset-0 rounded-full bg-linear-to-br from-primary to-accent opacity-20 blur-lg" />
                <div className="relative w-28 h-28 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                  <span className="text-4xl font-extrabold text-white font-mono tracking-tight select-none">SY</span>
                </div>
                <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-card" />
              </div>

              <h3 className="text-xl font-bold text-foreground mb-0.5">Sachin Yadav</h3>
              <p className="text-sm text-primary font-mono mb-4">Full Stack Developer</p>

              {/* Info */}
              <div className="space-y-2.5 text-left border-t border-border pt-4 mb-5">
                <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <MapPin size={14} className="text-primary shrink-0" />
                  <span>Ghaziabad, UP, India</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Mail size={14} className="text-primary shrink-0" />
                  <span className="truncate">sachuyadav1734@gmail.com</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Link size={14} className="text-primary shrink-0" />
                  <a href="https://www.linkedin.com/in/sachin-yadav-225930230" target="_blank" rel="noreferrer"
                    className="hover:text-primary transition-colors flex items-center gap-1">
                    LinkedIn <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap justify-center gap-1.5 text-xs font-mono">
                {["Python","Django","JavaScript","React","SQL"].map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground text-xs font-mono">
        <span>scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.4, repeat: Infinity }}
          className="w-px h-8 bg-linear-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}