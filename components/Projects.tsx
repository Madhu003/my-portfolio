import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  BarChart3, ShoppingBag, FlaskConical, Package,
  ScanLine, Activity, LayoutGrid, ArrowUpRight, Tag, ChevronRight,
} from "lucide-react";

const projects = [
  {
    title: "Base Smart",
    company: "Impact Analytics",
    period: "Sep 2023 – Present",
    gradient: "from-blue-900/40 to-violet-900/30",
    icon: <BarChart3 size={52} strokeWidth={1} />,
    metrics: ["40% compute cost ↓", "70% onboarding ↓", "5000+ connections"],
    tags: ["WebSockets", "Redis Pub/Sub", "Cloud Functions", "Node.js", "FastAPI", "TypeScript"],
    challenge: "Legacy simulations took 10+ minutes and the frontend used heavy short-polling, causing massive server load and DB contention.",
    solution: "Engineered a High-Concurrency Notification Service using WebSockets and Redis Pub/Sub deployed as a decoupled Cloud Function. Built a Metadata-Driven API layer that allows DB schema (columns, hierarchies) to be configured via JSON at runtime.",
  },
  {
    title: "E-Commerce For Customised Door",
    company: "Nagarro",
    period: "Sep 2022 – Jan 2023",
    gradient: "from-amber-900/40 to-orange-900/30",
    icon: <ShoppingBag size={52} strokeWidth={1} />,
    metrics: ["99.9% uptime", "60% latency ↓", "0 overselling errors"],
    tags: ["Node.js Clustering", "Redis", "MongoDB", "TypeScript", "Atomic Locks"],
    challenge: "Monolithic architecture suffered race conditions during Flash Sale peaks — inventory overselling and high API latency.",
    solution: "Implemented Node.js Clustering for multi-core throughput, a Distributed Redis Cache for product catalogs, and a Transactional Inventory System with MongoDB Atomic Locks for strict consistency.",
  },
  {
    title: "Test & Smart",
    company: "Impact Analytics",
    period: "Aug 2021 – Jun 2022",
    gradient: "from-emerald-900/40 to-teal-900/30",
    icon: <FlaskConical size={52} strokeWidth={1} />,
    metrics: ["25% markdowns ↓", "60% query speed ↑", "10M+ rows processed"],
    tags: ["Python Asyncio", "PostgreSQL", "Node.js", "MongoDB", "Partition Indexing"],
    challenge: "Processing millions of historical sales records caused query timeouts and locked production tables.",
    solution: "Optimized the ingestion pipeline using Python Asyncio for parallel chunk processing. Redesigned PostgreSQL schema with partition strategies and composite indexing, plus a 'Store-Level Allotment' algorithm correlating seasonality with sales velocity.",
  },
  {
    title: "JOANN Allocation",
    company: "Impact Analytics",
    period: "Apr 2021 – Aug 2021",
    gradient: "from-indigo-900/40 to-blue-900/30",
    icon: <Package size={52} strokeWidth={1} />,
    metrics: ["100% spreadsheet eliminated", "50% replenishment cycle ↑", "Millions of SKUs"],
    tags: ["Vue.js", "Node.js", "JavaScript", "ERP Integration", "Aggregation Pipelines"],
    challenge: "Merchandisers relied on crash-prone spreadsheets to manually allocate inventory, causing slow replenishment and stockouts.",
    solution: "Built a high-performance Vue.js grid UI to visualize thousands of SKUs vs. store locations. Engineered Node.js aggregation pipelines for bulk-approve of thousands of allocation recommendations, integrated directly with legacy ERP systems.",
  },
  {
    title: "Datafornix",
    company: "Ranosys Technologies",
    period: "Apr 2019 – Mar 2021",
    gradient: "from-rose-900/40 to-pink-900/30",
    icon: <ScanLine size={52} strokeWidth={1} />,
    metrics: ["80% verification time ↓", "Unified REST API", "Banking-grade compliance"],
    tags: ["Python", "OpenCV", "Tesseract OCR", "HTML5 Canvas", "React.js", "MySQL"],
    challenge: "Manual KYC verification of government IDs was slow, error-prone, and a security risk across banking platforms.",
    solution: "Built a Python OCR pipeline wrapping Tesseract + OpenCV for image pre-processing and text extraction. Designed a normalized MySQL architecture for PII compliance and an HTML5 Canvas Annotation Tool generating JSON metadata to train internal AI models on new ID formats.",
  },
  {
    title: "SPOS",
    company: "Ranosys Technologies",
    period: "May 2019 – Jan 2020",
    gradient: "from-cyan-900/40 to-sky-900/30",
    icon: <Activity size={52} strokeWidth={1} />,
    metrics: ["Full patient lifecycle", "Doctor assignment", "Payment management"],
    tags: ["TypeScript", "npm", "Web Application", "Hospital Management"],
    challenge: "Hospitals lacked a unified digital platform to manage patients, staff, doctors, and billing in one workflow.",
    solution: "Developed a web-based Hospital Management System handling patient registration, doctor assignment, treatment tracking, and payment processing — managing the full patient lifecycle from intake to discharge.",
  },
  {
    title: "Mirror",
    company: "PaniPuri Soft Limited",
    period: "Dec 2017 – Apr 2019",
    gradient: "from-slate-800/60 to-gray-900/40",
    icon: <LayoutGrid size={52} strokeWidth={1} />,
    metrics: ["Multi-company ERP", "Inventory + Orders", "Accounting integrated"],
    tags: ["JavaScript", "npm", "Inventory Management", "Order Management", "Accounting"],
    challenge: "Businesses needed a unified platform for inventory, orders, purchasing, and accounting without relying on disparate tools.",
    solution: "Built Mirror — a multi-tenant Business ERP web application covering Inventory Management, Order Management, Purchase Orders, and Accounting modules, designed to serve multiple companies from a single platform.",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="py-24 md:py-36 bg-dark-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-cormorant italic text-gold text-lg mb-2"
        >
          🚀 Featured Work
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-oswald text-5xl md:text-7xl font-bold text-white uppercase tracking-tight mb-4 section-heading"
        >
          Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-manrope text-gray-600 text-sm mb-16"
        >
          {projects.length} projects across 4 companies
        </motion.p>

        <div className="flex flex-col gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.08 }}
              className="group grid md:grid-cols-5 border border-dark-border hover:border-gold/30 transition-all duration-500 overflow-hidden"
            >
              {/* Visual panel */}
              <div
                className={`md:col-span-2 bg-gradient-to-br ${project.gradient} p-8 md:p-10 flex flex-col justify-between min-h-[220px] relative overflow-hidden`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-gold/60 group-hover:text-gold transition-colors duration-300">
                    {project.icon}
                  </span>
                  <span className="font-oswald text-6xl font-bold text-white/5 select-none leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.metrics.map((m) => (
                    <span key={m} className="inline-flex items-center gap-1 font-manrope text-xs text-gold border border-gold/30 px-2 py-1">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content panel */}
              <div className="md:col-span-3 bg-dark-bg p-8 md:p-10 flex flex-col justify-between">
                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-manrope text-xs text-gold border border-gold/30 px-2 py-0.5">
                          {project.company}
                        </span>
                        <span className="font-manrope text-xs text-gray-600">{project.period}</span>
                      </div>
                      <h3 className="font-oswald text-2xl md:text-3xl font-bold text-white uppercase tracking-tight group-hover:text-gold transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight size={18} className="text-gray-700 group-hover:text-gold transition-colors duration-300 flex-shrink-0 mt-1 ml-2" />
                  </div>

                  {/* Challenge & Solution */}
                  <div className="space-y-3 mb-5">
                    <div className="flex gap-3">
                      <ChevronRight size={13} className="text-red-400/70 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-manrope text-xs font-semibold text-red-400/70 uppercase tracking-widest">Challenge · </span>
                        <span className="font-manrope text-sm text-gray-500 leading-relaxed">{project.challenge}</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <ChevronRight size={13} className="text-gold/60 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-manrope text-xs font-semibold text-gold/60 uppercase tracking-widest">Solution · </span>
                        <span className="font-manrope text-sm text-gray-400 leading-relaxed">{project.solution}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-dark-border">
                  <Tag size={11} className="text-gray-700 mt-1.5" />
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-manrope text-xs text-gray-600 px-3 py-1 border border-dark-border hover:border-gold/20 hover:text-gray-400 transition-all">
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
