import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";

const links = ["About", "Experience", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-dark-bg/95 backdrop-blur-md border-b border-dark-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-oswald text-2xl font-bold text-gold tracking-wider hover:opacity-80 transition-opacity"
        >
          MS
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="font-manrope text-sm tracking-widest uppercase text-gray-400 hover:text-gold transition-colors duration-300"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <a
          href="mailto:madhusudanarya003@gmail.com"
          className="hidden md:inline-flex items-center gap-2 border border-gold text-gold font-oswald text-sm tracking-widest uppercase px-5 py-2 hover:bg-gold hover:text-dark-bg transition-all duration-300"
        >
          <Mail size={14} />
          Hire Me
        </a>

        <button
          className="md:hidden text-gold"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-dark-bg/98 border-t border-dark-border px-6 py-4"
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="block w-full text-left font-oswald text-lg tracking-widest uppercase text-gray-400 hover:text-gold py-3 border-b border-dark-border last:border-0 transition-colors"
            >
              {link}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
