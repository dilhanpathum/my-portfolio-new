"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending....");
    
    const formData = new FormData(event.target);
    
    // Securely using environment variables so the key is not hardcoded in the repository
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (accessKey && accessKey !== "your_key_here") {
      formData.append("access_key", accessKey);
    } else {
      setResult("Form is not configured yet. Please try again later.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message Sent Successfully!");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.error(error);
      setResult("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setResult(""), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Let's connect and build something amazing!</h3>
            <p className="text-slate-400 mb-10 leading-relaxed">
              Whether you have a question, a project idea, or just want to say hi, my inbox is always open. I'll try my best to get back to you!
            </p>

            <div className="space-y-8">
              <div className="flex items-center group">
                <a href="mailto:dilhan.jayasiri@gmail.com" className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mr-6 group-hover:bg-cyan-500/10 group-hover:text-cyan-400 transition-colors border border-slate-700 group-hover:border-cyan-500/50 cursor-pointer">
                  <Mail size={24} className="text-slate-300 group-hover:text-cyan-400 transition-colors" />
                </a>
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Email</h4>
                  <a href="mailto:dilhan.jayasiri@gmail.com" className="text-lg font-medium text-slate-200 hover:text-cyan-400 transition-colors">
                    dilhan.jayasiri@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center group">
                <a href="tel:+94702471458" className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mr-6 group-hover:bg-emerald-500/10 group-hover:text-emerald-400 transition-colors border border-slate-700 group-hover:border-emerald-500/50 cursor-pointer">
                  <Phone size={24} className="text-slate-300 group-hover:text-emerald-400 transition-colors" />
                </a>
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Phone</h4>
                  <a href="tel:+94702471458" className="text-lg font-medium text-slate-200 hover:text-emerald-400 transition-colors">
                    +94 70 247 1458
                  </a>
                </div>
              </div>

              <div className="flex items-center group">
                <a href="https://www.google.com/maps/place/Gampaha" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mr-6 group-hover:bg-cyan-500/10 group-hover:text-cyan-400 transition-colors border border-slate-700 group-hover:border-cyan-500/50 cursor-pointer">
                  <MapPin size={24} className="text-slate-300 group-hover:text-cyan-400 transition-colors" />
                </a>
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Location</h4>
                  <span className="text-lg font-medium text-slate-200">
                    Gampaha, Sri Lanka

                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            viewport={{ once: false, margin: "-50px" }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass p-8 md:p-10 rounded-3xl relative overflow-hidden">
              {/* Decorative blurs inside the form card */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl transform-gpu -z-10" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl transform-gpu -z-10" />
              
              <form onSubmit={onSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="4"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-none"
                    placeholder="Hello Dilhan, I'd like to talk about..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex justify-center items-center group disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </button>
                
                {result && (
                  <p className={`text-center text-sm font-medium ${result.includes("Success") ? "text-emerald-400" : "text-amber-400"}`}>
                    {result}
                  </p>
                )}
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

