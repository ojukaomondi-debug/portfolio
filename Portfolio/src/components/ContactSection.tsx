import AnimatedSection from "./AnimatedSection";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-6">
      <AnimatedSection>
        <h2 className="section-heading gradient-text text-center mb-4">Get in Touch</h2>
        <p className="section-subheading text-center mb-16">Let's work together</p>
      </AnimatedSection>

      <div className="max-w-2xl mx-auto">
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {[
            { icon: <Mail size={20} />, label: "Email", value: "ojukaomondi@gmail.com", href: "mailto:ojukaomondi@gmail.com" },
            { icon: <Phone size={20} />, label: "Phone", value: "+254 745 988 691", href: "tel:+254745988691" },
            { icon: <MapPin size={20} />, label: "Location", value: "Nairobi, Kenya", href: "#" },
            { icon: <Github size={20} />, label: "GitHub", value: "ojukaomondi-debug", href: "https://github.com/ojukaomondi-debug" },
          ].map((item, i) => (
            <AnimatedSection key={item.label} delay={i * 0.1}>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="glass-card p-5 flex items-center gap-4 hover-lift group block"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium">{item.value}</p>
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4}>
          <div className="text-center">
            <a
              href="https://www.linkedin.com/in/solomon-omondi-09126027b/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-medium text-primary-foreground transition-all duration-300 hover-lift"
              style={{ background: "var(--gradient-primary)" }}
            >
              <Linkedin size={18} />
              Connect on LinkedIn
            </a>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default ContactSection;
