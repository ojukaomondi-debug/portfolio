import AnimatedSection from "./AnimatedSection";
import aboutPhoto from "@/assets/about-photo.jpg";

const AboutSection = () => (
  <section id="about" className="py-24">
    <div className="container mx-auto px-6">
      <AnimatedSection>
        <h2 className="section-heading gradient-text text-center mb-4">About Me</h2>
        <p className="section-subheading text-center mb-16 max-w-2xl mx-auto">
          A passionate developer turning ideas into digital reality
        </p>
      </AnimatedSection>

      <div className="flex flex-col lg:flex-row items-center gap-16">
        <AnimatedSection className="lg:w-2/5" delay={0.1}>
          <div className="relative">
            <div className="w-full max-w-sm mx-auto rounded-2xl overflow-hidden glass-card p-2">
              <img
                src={aboutPhoto}
                alt="Solomon Omondi"
                className="w-full rounded-xl"
              />
            </div>
            <div className="absolute -z-10 top-4 left-4 w-full h-full rounded-2xl border border-primary/20" />
          </div>
        </AnimatedSection>

        <AnimatedSection className="lg:w-3/5" delay={0.2}>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              I'm <span className="text-foreground font-semibold">Solomon Omondi Ojuka</span>, 
              a Software Engineering graduate from <span className="text-primary">Zetech University</span> based 
              in Nairobi, Kenya. I specialize in full-stack web development with a keen interest in cybersecurity.
            </p>
            <p>
              With hands-on experience in HTML, CSS, JavaScript, PHP, MySQL, and Python, I've built 
              role-based systems, secure authentication platforms, and responsive web applications. 
              I'm Cisco-certified in Introduction to Cybersecurity.
            </p>
            <p>
              I'm passionate about creating user-friendly, secure, and scalable digital solutions 
              that make a real difference.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: "Projects", value: "4+" },
              { label: "Technologies", value: "10+" },
              { label: "Certifications", value: "3" },
              { label: "Languages", value: "2" },
            ].map((stat) => (
              <div key={stat.label} className="glass-card p-4 text-center hover-lift cursor-default">
                <p className="text-2xl font-bold font-display gradient-text">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default AboutSection;
