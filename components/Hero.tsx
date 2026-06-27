import { motion } from "framer-motion";
import { ArrowDown, Send, Eye } from "lucide-react";

const ticker = "⚡ React.js · TypeScript · Node.js · Python · WebSockets · Next.js · FastAPI · GCP · Docker · Redis · PostgreSQL · BigQuery · ";

export default function Hero() {
  const letters = "MADHU SOODAN".split("");

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden noise-bg" id="home">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-cormorant italic text-gold text-xl md:text-2xl mb-4"
        >
          👋 Hello, I&apos;m
        </motion.p>

        <h1 className="font-oswald font-bold leading-none tracking-tight overflow-hidden">
          {letters.map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className={`inline-block ${char === " " ? "mr-4 md:mr-8" : ""} text-[clamp(52px,10vw,140px)] text-white`}
            >
              {char === " " ? " " : char}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center gap-4 mt-4 mb-8"
        >
          <span className="h-px w-12 bg-gold" />
          <p className="font-cormorant italic text-gold text-2xl md:text-4xl">
            Senior Software Engineer
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="font-manrope text-gray-400 text-base md:text-lg max-w-xl leading-relaxed mb-10"
        >
          8+ years architecting high-performance product engines — from real-time pricing dashboards
          to AI-driven annotation tools — at scale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex flex-wrap gap-4"
        >
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="font-oswald tracking-widest uppercase text-sm px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-dark-bg transition-all duration-300 flex items-center gap-2"
          >
            <Eye size={15} />
            View Work
          </button>
          <a
            href="mailto:madhusudanarya003@gmail.com"
            className="font-oswald tracking-widest uppercase text-sm px-8 py-4 bg-gold text-dark-bg font-semibold hover:bg-gold-light transition-all duration-300 flex items-center gap-2"
          >
            <Send size={15} />
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-dark-border"
        >
          {[
            { num: "8+", label: "Years Experience" },
            { num: "40%", label: "Efficiency Gains" },
            { num: "60fps", label: "UI Performance" },
            { num: "5", label: "Companies" },
          ].map(({ num, label }) => (
            <div key={label}>
              <p className="font-oswald text-3xl text-gold font-bold">{num}</p>
              <p className="font-manrope text-xs text-gray-500 uppercase tracking-widest mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="border-t border-dark-border mt-auto py-4 bg-dark-card/50">
        <div className="marquee-wrapper">
          <div className="marquee-track font-oswald text-sm tracking-widest text-gray-600 uppercase">
            <span>{ticker}</span>
            <span>{ticker}</span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-20 right-8 flex flex-col items-center gap-2"
      >
        <span className="font-manrope text-xs text-gray-600 tracking-widest uppercase [writing-mode:vertical-rl] mb-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={16} className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
