import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, ChevronRight, Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Impact Analytics",
    location: "Bengaluru",
    role: "Senior Software Engineer",
    period: "Sep 2023 – Present",
    current: true,
    highlights: [
      "Engineered Excel-like pivot table for multi-dimensional KPI analysis across millions of data points",
      "Architected real-time Pricing Dashboard (React + WebSockets + Python FastAPI) — 40% latency reduction",
      "Built JSON-driven Dynamic UI Engine — 70% reduction in client onboarding time",
      "Optimized rendering with TanStack Query + virtualization for consistent 60 FPS",
    ],
    tags: ["React", "WebSockets", "FastAPI", "TypeScript", "TanStack Query"],
  },
  {
    company: "Nagarro",
    location: "Jaipur",
    role: "Associate Staff Engineer",
    period: "Sep 2022 – Jan 2023",
    current: false,
    highlights: [
      "Developed WebComponents and Micro-Frontends integrated with Adobe Experience Manager (AEM)",
      "Integrated PCI-compliant payment gateways via Node.js for MERN e-commerce platform",
      "Built 'Door Visualizer' React tool with real-time pricing updates and high-fidelity rendering",
      "Architected Redux state for multi-step checkout flows and complex validation rules",
    ],
    tags: ["WebComponents", "MFE", "AEM", "Redux", "Node.js", "MERN"],
  },
  {
    company: "Impact Analytics",
    location: "Bengaluru",
    role: "Senior Software Engineer",
    period: "Apr 2021 – Jul 2022",
    current: false,
    highlights: [
      "Engineered Node.js + BigQuery APIs for high-speed retrieval of millions of retail KPI data points",
      "Led async/await refactoring initiative across legacy codebase",
      "Built React-based A/B testing Planning Component — 25% reduction in inventory markdowns",
      "Implemented client-side caching for instant Revenue/Units/Margin filtering",
    ],
    tags: ["Node.js", "BigQuery", "React", "GCP", "JavaScript"],
  },
  {
    company: "Ranosys Technologies",
    location: "Jaipur",
    role: "Software Engineer",
    period: "Apr 2019 – Apr 2021",
    current: false,
    highlights: [
      "Developed hybrid Node.js middleware orchestrating Python FastAPI + OpenCV/Tesseract for identity OCR",
      "Architected and published modular NPM SDK with live video stream for banking KYC clients",
      "Built HTML5 Canvas labeling suite for AI bounding-box annotation (pixel-perfect JSON metadata)",
      "Standardized coordinate metadata improving OCR model precision",
    ],
    tags: ["Node.js", "FastAPI", "HTML5 Canvas", "OpenCV", "NPM SDK"],
  },
  {
    company: "PaniPuri Soft",
    location: "",
    role: "Full Stack Developer",
    period: "Jan 2017 – Apr 2019",
    current: false,
    highlights: [
      "Built end-to-end supply chain and POS system with Java Spring Boot and Angular",
      "Automated inventory flows from production through to retail reporting",
    ],
    tags: ["Java", "Spring Boot", "Angular", "SQL"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-24 md:py-36 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-cormorant italic text-gold text-lg mb-2"
        >
          💼 Career Path
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-oswald text-5xl md:text-7xl font-bold text-white uppercase tracking-tight mb-16 section-heading"
        >
          Experience
        </motion.h2>

        <div className="relative">
          <div className="hidden md:block timeline-line" />

          <div className="flex flex-col gap-12 md:gap-0">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.12 }}
                  className="md:grid md:grid-cols-2 md:gap-8 items-start"
                >
                  <div className={`${isLeft ? "md:pr-16" : "md:col-start-2 md:pl-16"} relative`}>
                    <div
                      className={`hidden md:block absolute top-6 ${
                        isLeft ? "-right-[calc(2rem+1px)]" : "-left-[calc(2rem+1px)]"
                      } w-4 h-4 rounded-full bg-gold border-4 border-dark-bg z-10`}
                      style={{ transform: "translateX(50%)" }}
                    />

                    <div className="bg-dark-card border border-dark-border p-6 hover:border-gold/30 transition-all duration-300 group">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Briefcase size={16} className="text-gold" />
                            <h3 className="font-oswald text-xl font-bold text-white uppercase">
                              {exp.company}
                            </h3>
                            {exp.current && (
                              <span className="font-manrope text-xs bg-gold/20 text-gold px-2 py-0.5 rounded-full">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="font-cormorant italic text-gold text-lg">{exp.role}</p>
                          {exp.location && (
                            <p className="inline-flex items-center gap-1 font-manrope text-xs text-gray-600 mt-0.5">
                              <MapPin size={11} />
                              {exp.location}
                            </p>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 font-manrope text-xs text-gray-600 whitespace-nowrap ml-4 mt-1">
                          <Calendar size={11} />
                          {exp.period}
                        </span>
                      </div>

                      <ul className="space-y-2 mb-4">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="font-manrope text-sm text-gray-400 flex gap-2 items-start">
                            <ChevronRight size={14} className="text-gold mt-0.5 flex-shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-4 border-t border-dark-border">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-manrope text-xs text-gray-600 border border-dark-border px-2 py-1 group-hover:border-gold/20 group-hover:text-gray-400 transition-all"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
