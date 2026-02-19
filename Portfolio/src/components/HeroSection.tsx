import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/70" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-primary font-medium mb-4 tracking-widest uppercase text-sm"
            >
              Software Engineer
            </motion.p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              Hi, I'm{" "}
              <span className="gradient-text">Solomon</span>
              <br />
              Omondi Ojuka
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Dedicated Software Engineering graduate passionate about building secure, 
              scalable digital systems. Based in Nairobi, Kenya.
            </p>

            <div className="flex items-center gap-4 justify-center lg:justify-start mb-8">
              <a
                href="#contact"
                className="px-8 py-3 rounded-lg font-medium text-primary-foreground transition-all duration-300 hover-lift"
                style={{ background: "var(--gradient-primary)" }}
              >
                Get in Touch
              </a>
              <a
                href="#projects"
                className="px-8 py-3 rounded-lg font-medium border border-border text-foreground hover:border-primary hover:text-primary transition-all duration-300"
              >
                View Projects
              </a>
            </div>

            <div className="flex items-center gap-5 justify-center lg:justify-start">
              <a
                href="https://github.com/ojukaomondi-debug"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                <Github size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/solomon-omondi-09126027b/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="mailto:ojukaomondi@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                <Mail size={22} />
              </a>
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden glow-border animate-pulse-glow">
              <img
                src={profilePhoto}
                alt="Solomon Omondi Ojuka"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-primary/10 animate-float" />
            <div className="absolute -top-6 -left-6 w-14 h-14 rounded-full bg-accent/10 animate-float" style={{ animationDelay: "1s" }} />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
