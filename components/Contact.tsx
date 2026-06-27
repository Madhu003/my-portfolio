import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, ExternalLink, MapPin, Send, CheckCircle, AlertCircle, User, MessageSquare } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" ref={ref} className="py-24 md:py-36 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-cormorant italic text-gold text-lg mb-2"
        >
          📬 Get In Touch
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-oswald text-5xl md:text-7xl font-bold text-white uppercase tracking-tight mb-4 section-heading"
        >
          Contact
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-cormorant italic text-2xl md:text-3xl text-gray-400 mb-16 max-w-2xl"
        >
          Let&apos;s build something amazing together 🚀
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-0"
          >
            {[
              {
                icon: <Mail size={18} />,
                label: "Email",
                value: "madhusudanarya003@gmail.com",
                href: "mailto:madhusudanarya003@gmail.com",
              },
              {
                icon: <Phone size={18} />,
                label: "Phone",
                value: "+91 9799580805",
                href: "tel:+919799580805",
              },
              {
                icon: <ExternalLink size={18} />,
                label: "LinkedIn",
                value: "linkedin.com/in/madhu003",
                href: "https://linkedin.com/in/madhu003",
              },
              {
                icon: <MapPin size={18} />,
                label: "Location",
                value: "Bengaluru, Karnataka, India",
                href: null,
              },
            ].map(({ icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4 border-b border-dark-border py-6 group">
                <span className="text-gold mt-0.5 group-hover:scale-110 transition-transform duration-200">
                  {icon}
                </span>
                <div>
                  <p className="font-manrope text-xs text-gray-600 uppercase tracking-widest mb-1">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-oswald text-lg text-white hover:text-gold transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-oswald text-lg text-white">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {submitted ? (
              <div className="flex flex-col items-start justify-center h-full gap-4">
                <CheckCircle size={48} className="text-gold" strokeWidth={1.5} />
                <h3 className="font-oswald text-3xl text-white uppercase">Message Sent!</h3>
                <p className="font-manrope text-gray-400">
                  Thanks for reaching out! I&apos;ll get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="font-oswald text-sm tracking-widest uppercase text-gold border border-gold px-6 py-3 hover:bg-gold hover:text-dark-bg transition-all mt-4"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div>
                  <label className="inline-flex items-center gap-2 font-manrope text-xs text-gray-600 uppercase tracking-widest mb-2">
                    <User size={12} />
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="inline-flex items-center gap-2 font-manrope text-xs text-gray-600 uppercase tracking-widest mb-2">
                    <Mail size={12} />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="inline-flex items-center gap-2 font-manrope text-xs text-gray-600 uppercase tracking-widest mb-2">
                    <MessageSquare size={12} />
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="form-input resize-none"
                  />
                </div>

                {error && (
                  <p className="inline-flex items-center gap-2 font-manrope text-sm text-red-400">
                    <AlertCircle size={14} />
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 font-oswald tracking-widest uppercase text-sm px-8 py-4 bg-gold text-dark-bg font-semibold hover:bg-gold-light transition-all duration-300 w-fit"
                >
                  <Send size={14} />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
