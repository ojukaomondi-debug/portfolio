import AnimatedSection from "./AnimatedSection";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Web Designer",
    company: "Rollyne Wear Organisation",
    tasks: [
      "Designed and maintained responsive website layouts",
      "Developed user-friendly interfaces using HTML, CSS, and JavaScript",
      "Improved website usability and digital presentation",
    ],
  },
  {
    title: "Cyber Attendant",
    company: "Giquita Cyber",
    tasks: [
      "Provided technical support and internet services",
      "Assisted with document processing and online applications",
      "Troubleshot hardware and software issues",
    ],
  },
  {
    title: "IT/Software Intern",
    company: "Context Expert Agencies Limited",
    tasks: [
      "Assisted in system installation and maintenance",
      "Supported database configuration and documentation",
      "Provided technical troubleshooting support",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="py-24">
    <div className="container mx-auto px-6">
      <AnimatedSection>
        <h2 className="section-heading gradient-text text-center mb-4">Work Experience</h2>
        <p className="section-subheading text-center mb-16">My professional journey</p>
      </AnimatedSection>

      <div className="max-w-3xl mx-auto relative">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-border" />

        {experiences.map((exp, i) => (
          <AnimatedSection key={exp.title} delay={i * 0.15}>
            <div className="relative pl-16 md:pl-20 pb-12 last:pb-0 group">
              {/* Dot */}
              <div className="absolute left-4 md:left-6 top-1 w-4 h-4 rounded-full bg-primary/20 border-2 border-primary group-hover:bg-primary transition-colors duration-300" />

              <div className="glass-card p-6 hover-lift">
                <div className="flex items-center gap-3 mb-3">
                  <Briefcase size={18} className="text-primary" />
                  <h3 className="font-display font-semibold text-lg">{exp.title}</h3>
                </div>
                <p className="text-accent font-medium text-sm mb-4">{exp.company}</p>
                <ul className="space-y-2">
                  {exp.tasks.map((task) => (
                    <li key={task} className="text-muted-foreground text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
