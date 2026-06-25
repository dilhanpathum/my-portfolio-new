"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowDown, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import Link from "next/link";
import Image from "next/image";

const roles = [
  "Associate Software Engineer",
  "Java Backend Developer",
  "Spring Boot Specialist",
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect logic
  useEffect(() => {
    let timer;
    const currentRole = roles[currentRoleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }, 50); // Speed of deleting
    } else {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          // Wait before starting to delete
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }, 100); // Speed of typing
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background gradients for aesthetic */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-cyan-500/20 rounded-full blur-3xl transform-gpu pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-emerald-500/20 rounded-full blur-3xl transform-gpu pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6 text-center lg:text-left"
          >
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-emerald-400 font-mono text-sm sm:text-base tracking-wider uppercase mb-2 block"
              >
                Welcome to my portfolio
              </motion.span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-4">
                Hi, I&apos;m <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                  Dilhan Pathum
                </span>
              </h1>
              
              <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-mono text-slate-300">
                  <span className="mr-1">&gt;</span>
                  {displayText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-[3px] h-6 sm:h-8 bg-cyan-500 ml-1 align-middle"
                  />
                </h2>
              </div>
            </div>

            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              First Class Honours Graduate in Computer Science and Technology. 
              I engineer high-performance distributed systems, scalable microservices, 
              and secure enterprise applications.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
              <Link 
                href="#projects"
                className="px-8 py-3.5 rounded-md bg-cyan-600 hover:bg-cyan-500 text-white font-semibold transition-all duration-300 flex items-center group shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] w-full sm:w-auto justify-center"
              >
                View Work
                <ArrowDown size={18} className="ml-2 group-hover:translate-y-1 transition-transform" />
              </Link>
              <a 
                href="/cv/Dilhan_Pathum_CV.pdf" 
                download="Dilhan_Pathum_CV.pdf"
                className="px-8 py-3.5 rounded-md bg-transparent border border-slate-600 hover:border-emerald-500 hover:text-emerald-400 text-slate-300 font-semibold transition-all duration-300 flex items-center w-full sm:w-auto justify-center"
              >
                <FileText size={18} className="mr-2" />
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start space-x-6 pt-8">
              <a href="https://github.com/dilhanpathum" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors hover:scale-110 transform duration-200 drop-shadow-[0_0_8px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
                <GithubIcon size={24} />
              </a>
              <a href="https://linkedin.com/in/dilhanpathum" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors hover:scale-110 transform duration-200 drop-shadow-[0_0_8px_rgba(16,185,129,0)] hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]">
                <LinkedinIcon size={24} />
              </a>
              <a href="mailto:dilhan.jayasiri@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors hover:scale-110 transform duration-200 drop-shadow-[0_0_8px_rgba(6,182,212,0)] hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:flex justify-center items-center relative"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 group">
              {/* Outer boundary circle (Stationary) */}
              <div className="absolute inset-0 border-2 border-cyan-500/10 rounded-full" />
              
              {/* Inner dashed boundary circle (Stationary) */}
              <div className="absolute inset-4 border-2 border-dashed border-emerald-500/20 rounded-full" />
              
              {/* Spinning little line pieces (arcs) perfectly in the middle between the two circles */}
              <div className="absolute inset-2 border-2 border-transparent border-t-cyan-400 rounded-full animate-[spin_4s_linear_infinite] drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
              <div className="absolute inset-2 border-2 border-transparent border-b-emerald-400 rounded-full animate-[spin_6s_linear_infinite_reverse] drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              
              {/* Parent container for shadow and background blur */}
              <div className="absolute inset-8 rounded-full bg-slate-800/50 backdrop-blur-sm shadow-[0_0_30px_rgba(6,182,212,0.3)] group-hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] transition-shadow duration-500">
                {/* Inner container specifically for clipping to prevent overflow bug */}
                <div className="absolute inset-0 rounded-full overflow-hidden [-webkit-mask-image:-webkit-radial-gradient(white,black)]">
                  <Image 
                    src="/profile.png" 
                    alt="Dilhan Pathum"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {/* Shine Effect */}
                  <div className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shine_4s_infinite] pointer-events-none" />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
