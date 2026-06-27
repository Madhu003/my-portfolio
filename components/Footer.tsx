import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, ExternalLink, Phone, ArrowUp, ChevronRight } from "lucide-react";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="bg-dark-card border-t border-dark-border overflow-hidden">
      <div className="border-b border-dark-border overflow-hidden py-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-oswald font-bold text-white/5 text-[clamp(48px,12vw,160px)] leading-none whitespace-nowrap tracking-tight px-4 hover:text-white/10 transition-colors duration-500 cursor-default"
        >
          MADHU SOODAN
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="font-oswald text-3xl font-bold text-gold mb-4">MS</p>
            <p className="font-manrope text-sm text-gray-600 leading-relaxed">
              Senior Software Engineer crafting high-performance product engines.
              Based in Bengaluru, India. 🇮🇳
            </p>
          </motion.div>

          {/* Navigate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="font-manrope text-xs text-gray-600 uppercase tracking-widest mb-4">Navigate</p>
            <div className="flex flex-col gap-2">
              {["About", "Experience", "Skills", "Projects", "Contact"].map((link) => (
                <button
                  key={link}
                  onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                  className="inline-flex items-center gap-1 font-manrope text-sm text-gray-500 hover:text-gold transition-colors text-left group"
                >
                  <ChevronRight size={12} className="text-gold/0 group-hover:text-gold transition-colors" />
                  {link}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="font-manrope text-xs text-gray-600 uppercase tracking-widest mb-4">Connect</p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:madhusudanarya003@gmail.com"
                className="inline-flex items-center gap-2 font-manrope text-sm text-gray-500 hover:text-gold transition-colors"
              >
                <Mail size={14} className="text-gold" />
                Email
              </a>
              <a
                href="https://linkedin.com/in/madhu003"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-manrope text-sm text-gray-500 hover:text-gold transition-colors"
              >
                <ExternalLink size={14} className="text-gold" />
                LinkedIn
              </a>
              <a
                href="tel:+919799580805"
                className="inline-flex items-center gap-2 font-manrope text-sm text-gray-500 hover:text-gold transition-colors"
              >
                <Phone size={14} className="text-gold" />
                Phone
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-6 border-t border-dark-border flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="font-manrope text-xs text-gray-600">
            © 2025 Madhu Soodan · Built with ❤️ using React & Framer Motion
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 font-oswald text-xs tracking-widest uppercase text-gold border border-gold/30 px-4 py-2 hover:border-gold hover:bg-gold hover:text-dark-bg transition-all duration-300"
          >
            <ArrowUp size={13} />
            Back to Top
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
