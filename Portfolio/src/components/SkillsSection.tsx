import AnimatedSection from "./AnimatedSection";
import { Code, Database, Shield, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: <Code size={24} />,
    title: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
  },
  {
    icon: <Database size={24} />,
    title: "Backend & Database",
    skills: ["PHP", "Python", "REST APIs", "JWT Auth", "MySQL", "SQL"],
  },
  {
    icon: <Shield size={24} />,
    title: "Cybersecurity",
    skills: ["Cisco Certified", "Network Security", "Linux Fundamentals", "bcrypt"],
  },
  {
    icon: <Wrench size={24} />,
    title: "Tools & Platforms",
    skills: ["Git & GitHub", "VS Code", "XAMPP", "Vercel", "Render", "MS Office"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-6">
      <AnimatedSection>
        <h2 className="section-heading gradient-text text-center mb-4">Technical Skills</h2>
        <p className="section-subheading text-center mb-16">Technologies and tools I work with</p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((cat, i) => (
          <AnimatedSection key={cat.title} delay={i * 0.1}>
            <div className="glass-card p-6 h-full hover-lift group">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-primary bg-primary/10 group-hover:bg-primary/20 transition-colors">
                {cat.icon}
              </div>
              <h3 className="font-display font-semibold text-lg mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
