import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Layout, Zap, Server, Cloud, Database } from "lucide-react";

const skills = [
  {
    icon: <Layout size={32} strokeWidth={1.5} />,
    title: "Frontend Architecture",
    tags: ["React.js", "TypeScript", "Redux Toolkit", "TanStack Query", "Next.js", "Micro-Frontends", "WebComponents", "Context API"],
    col: "md:col-span-2",
  },
  {
    icon: <Zap size={32} strokeWidth={1.5} />,
    title: "Real-Time & Performance",
    tags: ["WebSockets", "HTML5 Canvas", "Webpack", "Vite", "Virtualization", "NPM SDK Design", "Browser Perf Tuning"],
    col: "",
  },
  {
    icon: <Server size={32} strokeWidth={1.5} />,
    title: "Backend & API",
    tags: ["Node.js", "Python", "FastAPI", "Asyncio", "RESTful APIs", "BigQuery API", "Java Spring Boot"],
    col: "",
  },
  {
    icon: <Cloud size={32} strokeWidth={1.5} />,
    title: "Cloud & DevOps",
    tags: ["GCP", "Docker", "Jenkins CI/CD", "Firebase", "Linux"],
    col: "",
  },
  {
    icon: <Database size={32} strokeWidth={1.5} />,
    title: "Languages & Databases",
    tags: ["JavaScript ES6+", "TypeScript", "Python", "SQL", "Java", "PostgreSQL", "Google BigQuery", "HTML5/CSS3"],
    col: "md:col-span-2",
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="py-24 md:py-36 bg-dark-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-cormorant italic text-gold text-lg mb-2"
        >
          🛠️ What I Work With
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-oswald text-5xl md:text-7xl font-bold text-white uppercase tracking-tight mb-16 section-heading"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              className={`bento-card bg-dark-bg border border-dark-border p-6 hover:border-gold/30 transition-all duration-300 ${skill.col}`}
            >
              <div className="relative z-10">
                <span className="text-gold mb-4 block">{skill.icon}</span>
                <h3 className="font-oswald text-xl font-bold text-white uppercase tracking-wide mb-4">
                  {skill.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-manrope text-xs text-gray-500 border border-dark-border px-3 py-1.5 hover:border-gold/40 hover:text-gray-300 transition-all duration-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
