"use client";

import { motion } from "framer-motion";
import { Server, Database, Cloud, ShieldCheck, Layout } from "lucide-react";

const skillCategories = [
  {
    title: "Backend Frameworks",
    icon: <Server className="text-cyan-400" size={32} />,
    skills: ["Java", "Spring Boot", "Node.js", "Express.js", "Django REST"],
  },
  {
    title: "Databases & Caching",
    icon: <Database className="text-emerald-400" size={32} />,
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "Messaging & Cloud",
    icon: <Cloud className="text-cyan-400" size={32} />,
    skills: ["RabbitMQ", "Azure Service Bus", "AWS", "Docker"],
  },
  {
    title: "Security & Architecture",
    icon: <ShieldCheck className="text-emerald-400" size={32} />,
    skills: ["Keycloak", "JWT", "Microservices", "Event-Driven Architecture"],
  },
  {
    title: "Frontend & Libraries",
    icon: <Layout className="text-cyan-400" size={32} />,
    skills: ["React.js", "Next.js", "Tailwind CSS", "Three.js"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          viewport={{ once: false, margin: "-50px" }} whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="glass p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="mb-6 bg-slate-900/50 w-16 h-16 rounded-xl flex items-center justify-center border border-slate-700 group-hover:border-cyan-500/50 transition-colors">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-6 font-mono tracking-tight">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-slate-900/80 text-slate-300 text-sm rounded-md border border-slate-700/50 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

