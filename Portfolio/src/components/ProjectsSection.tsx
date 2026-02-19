import AnimatedSection from "./AnimatedSection";
import { ExternalLink, FolderOpen } from "lucide-react";

const projects = [
  {
    title: "Trackify",
    subtitle: "Deadline Reminder & Project Submission System",
    description: "Role-based system with Student, Faculty, and Admin roles. Features JWT authentication, bcrypt security, deadline tracking and project submission.",
    tags: ["PHP", "MySQL", "JWT", "bcrypt"],
  },
  {
    title: "JK Checker",
    subtitle: "Identity Recognition System",
    description: "Web platform to extract user details from images, integrating Python backend with structured data output.",
    tags: ["Python", "REST API", "Web"],
  },
  {
    title: "Animal Website",
    subtitle: "Moringa School Project",
    description: "Responsive website built with modern web technologies showcasing clean design and responsive layouts.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Home Rental Booking",
    subtitle: "Rental Listing Platform",
    description: "Full rental listing and booking platform with search filtering functionality for finding ideal homes.",
    tags: ["PHP", "MySQL", "Bootstrap"],
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-6">
      <AnimatedSection>
        <h2 className="section-heading gradient-text text-center mb-4">Projects</h2>
        <p className="section-subheading text-center mb-16">Things I've built</p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projects.map((project, i) => (
          <AnimatedSection key={project.title} delay={i * 0.1}>
            <div className="glass-card p-6 h-full hover-lift group cursor-default">
              <div className="flex items-start justify-between mb-4">
                <FolderOpen size={28} className="text-primary" />
                <ExternalLink size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-1">{project.title}</h3>
              <p className="text-accent text-sm mb-3">{project.subtitle}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs text-primary/80 bg-primary/10 px-3 py-1 rounded-full">
                    {tag}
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

export default ProjectsSection;
