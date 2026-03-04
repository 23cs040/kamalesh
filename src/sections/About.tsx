import { motion } from "framer-motion";
import { MapPin, Code2, Cloud, Cpu } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import GlassCard from "@/components/GlassCard";

const highlights = [
  { icon: Code2, label: "Full Stack Developer" },
  { icon: Cloud, label: "Cloud & DevOps Enthusiast" },
  { icon: Cpu, label: "CSE Student" },
];

const AboutSection = () => (
  <section id="about" className="section-container">
    <SectionTitle title="About Me" subtitle="Get to know me better" />
    <div className="grid lg:grid-cols-3 gap-8">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="lg:col-span-2"
      >
        <GlassCard>
          <p className="text-lg text-foreground/90 leading-relaxed mb-6">
            Motivated Computer Science Engineering student passionate about cloud computing,
            DevOps, and full-stack development. Interested in building scalable web applications
            and deploying applications on cloud platforms.
          </p>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin size={18} className="text-primary" />
            <span>GandhiGrammam South, Karur-639004, Tamil Nadu, India</span>
          </div>
        </GlassCard>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        {highlights.map((item, i) => (
          <GlassCard key={i} className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10 neon-border">
              <item.icon className="text-primary" size={24} />
            </div>
            <span className="font-semibold text-foreground">{item.label}</span>
          </GlassCard>
        ))}
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
