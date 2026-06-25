"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Associate Software Engineer",
    company: "INTTEQ (Pvt) Ltd",
    period: "Oct 2025 - Present",
    description: [
      "Engineered high-performance microservices, improving system scalability and reliability.",
      "Developed reusable shared libraries for seamless RabbitMQ and Azure Service Bus integrations.",
      "Built a Universal Storage Connector Library to abstract various cloud and local storage providers.",
      "Integrated Keycloak for robust Identity and Access Management (IAM) across services.",
    ],
  },
  {
    role: "Backend Developer Intern",
    company: "INTTEQ (Pvt) Ltd",
    period: "Apr 2025 - Oct 2025",
    description: [
      "Contributed to the backend development of a comprehensive UK-based Learning Management System (LMS).",
      "Implemented and managed asynchronous message queues for background processing tasks.",
      "Optimized MongoDB queries and indexes, significantly enhancing data retrieval performance.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-900/50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Professional <span className="text-cyan-400">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Vertical line connecting timeline items */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-slate-700" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-8 md:pl-24"
              >
                {/* Timeline dot */}
                <div className="absolute left-[-5px] md:left-[27px] top-1 w-3 h-3 bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)] border-2 border-slate-900 z-10" />
                
                <div className="glass p-8 rounded-2xl hover:border-cyan-500/30 transition-colors group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex items-center text-emerald-400 font-medium">
                        <Briefcase size={16} className="mr-2" />
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex items-center text-slate-400 text-sm mt-2 md:mt-0 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700">
                      <Calendar size={14} className="mr-2" />
                      {exp.period}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start text-slate-300">
                        <span className="text-cyan-500 mr-3 mt-1.5 leading-none text-lg">•</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

