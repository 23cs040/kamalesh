import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import GlassCard from "@/components/GlassCard";

const EducationSection = () => (
  <section id="education" className="section-container">

    <SectionTitle
      title="Education"
      subtitle="My academic background"
    />

    <div className="max-w-3xl mx-auto space-y-6">

      {/* College Education */}

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >

        <GlassCard className="relative overflow-hidden">

          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />

          <div className="flex items-start gap-4 relative">

            <div className="p-4 rounded-xl bg-primary/10 neon-border shrink-0">
              <GraduationCap className="text-primary" size={32} />
            </div>

            <div>

              <h3 className="text-xl font-display font-bold text-foreground mb-1">
                Bachelor of Engineering – Computer Science and Engineering
              </h3>

              <p className="text-primary font-mono text-sm">
                Jai Shriram Engineering College
              </p>

              <p className="text-muted-foreground text-sm mb-2">
                Karur, Tamil Nadu
              </p>

              <div className="flex items-center gap-2">
                <Award className="text-primary" size={18} />
                <span className="text-foreground font-semibold">
                  CGPA: 7.56 / 10 (up to 5th semester)
                </span>
              </div>

            </div>

          </div>

        </GlassCard>

      </motion.div>


      {/* School Education */}

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >

        <GlassCard className="relative overflow-hidden">

          <div className="flex items-start gap-4">

            <div className="p-4 rounded-xl bg-primary/10 neon-border shrink-0">
              <GraduationCap className="text-primary" size={32} />
            </div>

            <div>

              <h3 className="text-xl font-display font-bold text-foreground mb-1">
                Higher Secondary Education
              </h3>

              <p className="text-primary font-mono text-sm">
                Government Model Higher Secondary School
              </p>

              <p className="text-muted-foreground text-sm">
                Karur, Tamil Nadu
              </p>

              <p className="text-muted-foreground text-sm mb-2">
                Jun 2022 – May 2023
              </p>

              <div className="flex items-center gap-2">
                <Award className="text-primary" size={18} />
                <span className="text-foreground font-semibold">
                  Percentage: 65%
                </span>
              </div>

            </div>

          </div>

        </GlassCard>

      </motion.div>

    </div>

  </section>
);

export default EducationSection;