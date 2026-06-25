"use client";

import { motion } from "framer-motion";
import { FolderGit2, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import Image from "next/image";

const projects = [
  {
    title: "Learning Institution Resource Coordination Platform",
    description: "A platform featuring a dynamic leaderboard, QR scanning for efficient access, interactive quizzes, real-time feedback, and a 3D classroom feature to enrich the virtual learning environment.",
    tech: ["React.js", "Spring Boot", "3D Modeling"],
    image: "/projects/1.png",
    links: {
      github: "https://github.com/dilhanpathum/Nuwana-Education-Institute---Frontend.git",
      live: "/",
    },
  },
  {
    title: "Hotel Accommodations & Booking Platform",
    description: "Streamlined hotel management and booking processes. Allows managers to list accommodations, while users can book rooms, make secure payments, and submit feedback.",
    tech: ["PHP", "MySQL", "JavaScript"],
    image: "/projects/2.png",
    links: {
      github: "https://github.com/dilhanpathum/Stayeeza-Hotel-Accommodations-Booking-Platform.git",
      live: "/",
    },
  },
  {
    title: "Food Ordering System",
    description: "Enables users to view available food items and place orders seamlessly, empowering managers to add and manage menu items to streamline the food ordering process.",
    tech: ["React.js", "Django REST API"],
    image: "/projects/3.jpg",
    links: {
      github: "https://github.com/dilhanpathum/Biteblaze---Using-React-Django-RestApi.git",
      live: "/",
    },
  },
  {
    title: "Tour Planner Website",
    description: "Allows tourists to explore various packages, make secure payments, and view popular destinations, enhancing the trip planning experience.",
    tech: ["HTML", "CSS", "PHP"],
    image: "/projects/4.png",
    links: {
      github: "https://github.com/dilhanpathum/Tournee-Web-Planer-Website",
      live: "/",
    },
  },
  {
    title: "Tour Planner Web Application",
    description: "Dynamic web application allowing tourists to create, manage, and customize their travel schedules efficiently.",
    tech: ["Java MVC", "HTML", "CSS"],
    image: "/projects/5.png",
    links: {
      github: "https://github.com/dilhanpathum/Tour-Planner-Web-Application",
      live: "/",
    },
  },
  {
    title: "Smart Aquarium System",
    description: "Simulation system to monitor critical aquarium parameters such as pH levels, water quality, and water levels. Automates feeding to ensure optimal conditions for aquatic life.",
    tech: ["C++", "Arduino Uno", "Proteus"],
    image: "/projects/6.png",
    links: {
      github: "https://github.com/dilhanpathum/Smart-Aquarium-System",
      live: "/",
    },
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Selected <span className="text-cyan-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl flex flex-col h-full group hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] transition-all duration-300 overflow-hidden"
            >
              {/* Project Image */}
              <div className="relative w-full h-52 overflow-hidden border-b border-slate-700/50">
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay" />
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>

                <div className="flex justify-between items-end mt-auto">
                  <div className="flex flex-wrap gap-x-3 gap-y-2 pr-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs font-mono text-emerald-400/80 tracking-wide bg-emerald-500/10 px-2 py-1 rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-3 pb-1 shrink-0">
                    {project.links.github !== "/" && (
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors">
                        <GithubIcon size={20} />
                      </a>
                    )}
                    {project.links.live !== "/" && (
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

