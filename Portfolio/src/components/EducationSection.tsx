import AnimatedSection from "./AnimatedSection";
import { GraduationCap, Award } from "lucide-react";

const EducationSection = () => (
  <section id="education" className="py-24">
    <div className="container mx-auto px-6">
      <AnimatedSection>
        <h2 className="section-heading gradient-text text-center mb-4">Education & Certifications</h2>
        <p className="section-subheading text-center mb-16">My academic background</p>
      </AnimatedSection>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Education */}
        <AnimatedSection delay={0.1}>
          <div className="glass-card p-8 h-full hover-lift">
            <GraduationCap size={32} className="text-primary mb-4" />
            <h3 className="font-display font-semibold text-xl mb-2">Diploma in Software Engineering</h3>
            <p className="text-accent font-medium mb-1">Zetech University</p>
            <p className="text-muted-foreground text-sm">2023 – 2025</p>
          </div>
        </AnimatedSection>

        {/* Certifications */}
        <AnimatedSection delay={0.2}>
          <div className="glass-card p-8 h-full hover-lift">
            <Award size={32} className="text-accent mb-4" />
            <h3 className="font-display font-semibold text-xl mb-4">Certifications</h3>
            <ul className="space-y-3">
              {[
                "Introduction to Cybersecurity – Cisco (Certified)",
                "HTML, CSS & JavaScript – Moringa School",
                "Cloud Computing & Data Structures (Academic)",
              ].map((cert) => (
                <li key={cert} className="text-muted-foreground text-sm flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default EducationSection;
