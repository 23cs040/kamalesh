import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, X } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import GlassCard from "@/components/GlassCard";

type Cert = {
  title: string;
  org: string;
  year: string;
  pdf: string;
};

const certs: Cert[] = [
  { title: "Python Workshop Certificate", org: "Brainery Spot Technology", year: "2024", pdf: "/python-workshop.pdf" },
  { title: "Python Internship Certificate", org: "Brainery Spot Technology", year: "2024", pdf: "/python-internship.pdf" },
  { title: "Flutter UI Workshop", org: "Jai Shriram Engineering College", year: "2025", pdf: "/flutter-ui.pdf" },
  { title: "NOVA 2K24 Project Expo", org: "Jai Shriram Engineering College", year: "2024", pdf: "/nova2k24.pdf" },
  { title: "Texperia 2025 Participation", org: "SNS College of Technology", year: "2025", pdf: "/texperia2025.pdf" },
  { title: "MERN Stack Web Development", org: "Altalya Solutions Pvt Ltd", year: "2025", pdf: "/mern-stack.pdf" },
];

const CertificationsSection = () => {
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  return (
    <section id="certifications" className="section-container">

      <SectionTitle
        title="Certifications"
        subtitle="Credentials & achievements"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {certs.map((cert, i) => (

          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >

            <GlassCard className="h-full flex flex-col">

              <div className="flex items-start gap-3 mb-3">
                <Award className="text-primary shrink-0 mt-1" size={20} />

                <h3 className="font-display font-semibold text-sm">
                  {cert.title}
                </h3>

              </div>

              <p className="text-muted-foreground text-sm">
                {cert.org}
              </p>

              <p className="text-primary font-mono text-xs mb-4">
                {cert.year}
              </p>

              <button
                onClick={() => setSelectedPdf(cert.pdf)}
                className="mt-auto glass-card px-4 py-2 text-sm flex items-center gap-2 hover:text-primary transition-colors w-fit"
              >
                <ExternalLink size={14} />
                View Certificate
              </button>

            </GlassCard>

          </motion.div>

        ))}

      </div>

      <AnimatePresence>

        {selectedPdf && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setSelectedPdf(null)}
          >

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="glass-card w-full max-w-4xl h-[80vh] relative"
              onClick={(e) => e.stopPropagation()}
            >

              <button
                onClick={() => setSelectedPdf(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-muted hover:bg-primary/20"
              >
                <X size={20} />
              </button>

              <iframe
                src={selectedPdf}
                className="w-full h-full rounded-lg"
                title="Certificate Viewer"
              />

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
};

export default CertificationsSection;