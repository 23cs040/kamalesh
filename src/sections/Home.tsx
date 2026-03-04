import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import useTypingEffect from "@/hooks/useTypingEffect";
import HeroScene from "@/components/HeroScene";

const roles = [
  "Full Stack Developer",
  "Cloud Enthusiast",
  "DevOps Learner",
  "Open Source Explorer",
];

const HomeSection = () => {
  const typedText = useTypingEffect(roles, 80, 40, 1500);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroScene />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold mb-4"
        >
          I'm <span className="gradient-text">Kamalesh G</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="h-10 sm:h-12 flex items-center justify-center mb-6"
        >
          <span className="text-xl sm:text-2xl lg:text-3xl font-body text-muted-foreground">
            {typedText}
            <span className="animate-pulse text-primary">|</span>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto"
        >
          Building Scalable Web Applications & Cloud Solutions
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >

          {/* GitHub */}

          <a
            href="https://github.com/23cs040"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all duration-300 shadow-lg hover:scale-105">
            <Github size={20} />
            GitHub
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/kamalesh-g-52709034a"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all duration-300 shadow-lg hover:scale-105"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>

          {/* Email */}

          <a
            href="mailto:kamaleshgopal29@gmail.com"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold transition-all duration-300 shadow-lg hover:scale-105"
          >
            <Mail size={20} />
            Email Me
          </a>

        </motion.div>

      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="animate-bounce text-primary" size={28} />
      </motion.div>

    </section>
  );
};

export default HomeSection;