import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Briefcase, GraduationCap, Zap, Mail, ExternalLink, Phone } from "lucide-react";

const chips = [
  { icon: <MapPin size={14} />, label: "Bengaluru, India" },
  { icon: <Briefcase size={14} />, label: "8+ Years Exp" },
  { icon: <GraduationCap size={14} />, label: "B.Tech CSE" },
  { icon: <Zap size={14} />, label: "60 FPS Engineer" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-24 md:py-36 bg-dark-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-cormorant italic text-gold text-lg mb-2"
        >
          👨‍💻 Who I Am
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-oswald text-5xl md:text-7xl font-bold text-white uppercase tracking-tight mb-16 section-heading"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-sm mx-auto">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold/40" />
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/20" />
              <img
                src="/profile.jpg"
                alt="Madhu Soodan"
                className="relative z-10 w-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                style={{ aspectRatio: "3/4" }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold z-20" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="font-oswald text-3xl md:text-4xl font-bold text-white mb-2 uppercase">
              Madhu Soodan
            </h3>
            <p className="font-cormorant italic text-gold text-xl mb-6">
              Senior Software Engineer
            </p>

            <p className="font-manrope text-gray-400 leading-relaxed mb-4">
              With over <span className="text-white font-medium">8 years of experience</span>, I specialize in building
              high-performance &quot;Product Engines&quot; — complex frontend systems that drive real business impact.
            </p>
            <p className="font-manrope text-gray-400 leading-relaxed mb-8">
              From architecting <span className="text-white font-medium">real-time pricing dashboards</span> consuming WebSocket
              streams, to shipping AI-driven annotation tools and{" "}
              <span className="text-white font-medium">micro-frontend architectures integrated with Adobe Experience Manager</span>
              {" "}— I thrive at the intersection of performance and product.
            </p>

            {/* Chips */}
            <div className="flex flex-wrap gap-3 mb-8">
              {chips.map(({ icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 font-manrope text-sm border border-dark-border text-gray-400 px-4 py-2 hover:border-gold hover:text-gold transition-all duration-300"
                >
                  <span className="text-gold">{icon}</span>
                  {label}
                </span>
              ))}
            </div>

            {/* Contact links */}
            <div className="flex flex-col gap-3">
              <a
                href="mailto:madhusudanarya003@gmail.com"
                className="inline-flex items-center gap-2 font-manrope text-sm text-gray-500 hover:text-gold transition-colors"
              >
                <Mail size={14} className="text-gold" />
                madhusudanarya003@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/madhu003"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-manrope text-sm text-gray-500 hover:text-gold transition-colors"
              >
                <ExternalLink size={14} className="text-gold" />
                linkedin.com/in/madhu003
              </a>
              <span className="inline-flex items-center gap-2 font-manrope text-sm text-gray-500">
                <Phone size={14} className="text-gold" />
                +91-9799580805
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
