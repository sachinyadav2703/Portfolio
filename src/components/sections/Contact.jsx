import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, MapPin, Mail, Phone, Loader2, Link, TerminalSquare } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  name:    z.string().min(2,  "Name must be at least 2 characters"),
  email:   z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (_data) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16">
            <p className="text-sm font-mono text-primary mb-2">06. What's Next?</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-5">Get In Touch</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              I'm currently open to opportunities and always happy to connect.
              Whether you have a project in mind or just want to say hello — feel free to reach out.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">

          {/* Contact Info */}
          <FadeIn direction="right">
            <div className="bg-card/50 border border-border rounded-xl p-8 h-full">
              <h4 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <TerminalSquare className="text-primary" /> Let's Connect
              </h4>

              <div className="space-y-7">
                {[
                  { icon: Mail, label: "Email", content: (
                    <a href="mailto:sachuyadav1734@gmail.com" className="text-foreground font-medium hover:text-primary transition-colors text-base">
                      sachuyadav1734@gmail.com
                    </a>
                  )},
                  { icon: Phone, label: "Phone", content: (
                    <p className="text-foreground font-medium text-base">+91 7011813320</p>
                  )},
                  { icon: MapPin, label: "Location", content: (
                    <p className="text-foreground font-medium">
                      Mansarovar Park, Lalkuan<br />
                      Ghaziabad (U.P) 201009
                    </p>
                  )},
                  { icon: Link, label: "LinkedIn", content: (
                    <a href="https://www.linkedin.com/in/sachin-yadav-225930230" target="_blank" rel="noreferrer"
                      className="text-foreground font-medium hover:text-primary transition-colors">
                      linkedin.com/in/sachin-yadav-225930230
                    </a>
                  )},
                ].map(({ icon: Icon, label, content }) => (
                  <div key={label} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 border border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-muted-foreground mb-0.5">{label}</p>
                      {content}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="left">
            <div className="bg-background border border-border rounded-xl overflow-hidden relative">
              <div className="flex items-center px-4 h-9 bg-muted border-b border-border gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="mx-auto font-mono text-xs text-muted-foreground">contact.sh</span>
              </div>

              <div className="p-8">
                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center min-h-[300px] text-center font-mono">
                    <span className="text-4xl text-primary mb-4">✓</span>
                    <p className="text-green-500 mb-2">$ message --status sent</p>
                    <p className="text-muted-foreground text-sm">
                      Thank you! I'll get back to you shortly.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="mt-8 px-4 py-2 border border-border rounded-md text-xs font-mono hover:border-primary hover:text-primary transition-colors"
                    >
                      Reset Form
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 font-mono text-sm">
                    
                    <div>
                      <label className="flex items-center gap-1.5 text-muted-foreground mb-1.5">
                        <span className="text-primary">$</span> Enter name:
                      </label>
                      <input
                        type="text"
                        {...register("name")}
                        placeholder="Your name"
                        className={`w-full bg-transparent border-b py-2 text-foreground outline-none transition-colors placeholder:text-muted-foreground/40 ${
                          errors.name ? "border-red-500/60" : "border-border focus:border-primary"
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-muted-foreground mb-1.5">
                        <span className="text-primary">$</span> Enter email:
                      </label>
                      <input
                        type="email"
                        {...register("email")}
                        placeholder="you@example.com"
                        className={`w-full bg-transparent border-b py-2 text-foreground outline-none transition-colors placeholder:text-muted-foreground/40 ${
                          errors.email ? "border-red-500/60" : "border-border focus:border-primary"
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-muted-foreground mb-1.5">
                        <span className="text-primary">$</span> Enter message:
                      </label>
                      <textarea
                        rows={4}
                        {...register("message")}
                        placeholder="Write your message here..."
                        className={`w-full bg-muted/30 border rounded mt-1 p-3 text-foreground outline-none transition-colors resize-none placeholder:text-muted-foreground/40 ${
                          errors.message ? "border-red-500/60" : "border-border focus:border-primary"
                        }`}
                      />
                      {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
                    </div>

                    <Button
                      type="submit"
                      className="w-full font-mono bg-primary text-primary-foreground hover:bg-primary/90"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</>
                      ) : (
                        <><Send className="mr-2 h-4 w-4" /> Send Message</>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}