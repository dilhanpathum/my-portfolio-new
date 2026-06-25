"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Trophy } from "lucide-react";

const educationDetails = [
  {
    degree: "B.Sc. (Hons) in Computer Science and Technology",
    institution: "Uva Wellassa University of Sri Lanka",
    highlight: "GPA: 3.71/4.00 - First Class Honours",
    icon: <GraduationCap size={24} className="text-cyan-400" />,
  },
  {
    degree: "Diploma in Information Technology",
    institution: "ESOFT Metro Campus",
    highlight: "Comprehensive IT foundation",
    icon: <BookOpen size={24} className="text-emerald-400" />,
  },
  {
    degree: "Diploma in English",
    institution: "ESOFT Metro Campus",
    highlight: "Professional Communication",
    icon: <BookOpen size={24} className="text-emerald-400" />,
  },
];

const achievements = [
  {
    title: "Research Publication (Accepted at ICMA 2026)",
    description: "“Enhancing Road Safety in Sri Lanka's Upland Areas: A Predictive Model Using Geographically Weighted Regression”",
    icon: <Award size={24} className="text-cyan-400" />,
  },
  {
    title: "Hackathon Competitor",
    description: "Actively participated and excelled in Uva Xtreme 1.1, Eng-Hack Coding Competition, and Uva Xtreme Programming Competition.",
    icon: <Trophy size={24} className="text-emerald-400" />,
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-slate-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-white mb-2">Education</h2>
              <div className="w-12 h-1 bg-cyan-500 rounded-full" />
            </div>

            <div className="space-y-6">
              {educationDetails.map((item, index) => (
                <div key={index} className="glass p-6 rounded-xl border-l-4 border-l-cyan-500 hover:border-l-emerald-500 transition-colors group">
                  <div className="flex items-start">
                    <div className="mt-1 mr-4 p-2 bg-slate-800 rounded-lg group-hover:bg-slate-700 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">
                        {item.degree}
                      </h3>
                      <p className="text-slate-400 mb-2">{item.institution}</p>
                      <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 text-sm font-medium rounded-full border border-cyan-500/20">
                        {item.highlight}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-white mb-2">Research & Awards</h2>
              <div className="w-12 h-1 bg-emerald-500 rounded-full" />
            </div>

            <div className="space-y-6">
              {achievements.map((item, index) => (
                <div key={index} className="glass p-6 rounded-xl border-l-4 border-l-emerald-500 hover:border-l-cyan-500 transition-colors group">
                  <div className="flex items-start">
                    <div className="mt-1 mr-4 p-2 bg-slate-800 rounded-lg group-hover:bg-slate-700 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

