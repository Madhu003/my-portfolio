import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Award, TrendingUp, Zap, Rocket, TrendingDown, Globe } from "lucide-react";

const metrics = [
  { num: 8, suffix: "+", label: "Years of Experience", icon: <Award size={28} strokeWidth={1.5} /> },
  { num: 40, suffix: "%", label: "Operational Efficiency Gained", icon: <TrendingUp size={28} strokeWidth={1.5} /> },
  { num: 60, suffix: "fps", label: "UI Performance Achieved", icon: <Zap size={28} strokeWidth={1.5} /> },
  { num: 70, suffix: "%", label: "Onboarding Time Reduced", icon: <Rocket size={28} strokeWidth={1.5} /> },
  { num: 25, suffix: "%", label: "Inventory Markdowns Cut", icon: <TrendingDown size={28} strokeWidth={1.5} /> },
  { num: 5, suffix: "", label: "Companies Impacted", icon: <Globe size={28} strokeWidth={1.5} /> },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-oswald text-5xl md:text-6xl font-bold gradient-text">
      {count}{suffix}
    </span>
  );
}

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" ref={ref} className="py-24 md:py-36 bg-dark-bg noise-bg relative">
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: "linear-gradient(#C5A059 1px, transparent 1px), linear-gradient(90deg, #C5A059 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-cormorant italic text-gold text-lg mb-2"
        >
          🏅 Impact Numbers
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-oswald text-5xl md:text-7xl font-bold text-white uppercase tracking-tight mb-16 section-heading"
        >
          Achievements
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="bg-dark-card border border-dark-border p-6 md:p-8 hover:border-gold/30 transition-all duration-300 group text-center"
            >
              <span className="text-gold mb-3 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {m.icon}
              </span>
              <Counter target={m.num} suffix={m.suffix} />
              <p className="font-manrope text-xs text-gray-500 uppercase tracking-widest mt-3 group-hover:text-gray-400 transition-colors">
                {m.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
