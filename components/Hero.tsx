"use client";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 pt-16"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary-900 dark:text-primary-50 leading-tight">
              Mohamed Latif
            </h1>
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-primary-600 dark:text-primary-300 font-light">
              Software Developer
            </h2>
          </div>

          <div className="flex flex-wrap gap-4 text-primary-600 dark:text-primary-300 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-accent-500" />
              <span>Cairo, Egypt</span>
            </div>
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-accent-500" />
              <a
                href="mailto:mohamedlatif505@gmail.com"
                className="hover:text-accent-600 transition-colors"
              >
                mohamedlatif505@gmail.com
              </a>
            </div>
          </div>

          {/* About Section Merged */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="text-primary-700 dark:text-primary-300 text-lg leading-relaxed space-y-4">
              <p>
                I'm a Software Developer with over 2 years of experience
                building full-stack applications using various technologies —
                from Node.js and TypeScript to React, Docker, AWS, and even
                Rust.
              </p>
              <p>
                While I specialize in backend development, I enjoy working
                across the stack and exploring how different technologies fit
                together. I've worked on projects in e-commerce, sports tech,
                and education, always aiming for high performance and quality.
              </p>
              <p>
                I love diving deep into the Web Platform and constantly
                experimenting with new tools and frameworks.
              </p>
            </div>
          </motion.div>

          {/* Social Links */}
          <div className="flex gap-4 pt-4">
            <a
              href="https://github.com/MohamedLatif5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl text-primary-700 dark:text-primary-300 hover:text-accent-600 transition-all duration-300 hover:scale-110"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/MohamedLatif5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl text-primary-700 dark:text-primary-300 hover:text-accent-600 transition-all duration-300 hover:scale-110"
            >
              <FaLinkedin />
            </a>
          </div>

          {/* CTA Button */}
          <div className="pt-6">
            <a
              href="#contact"
              className="inline-block px-8 py-3 bg-accent-600 text-white rounded-lg font-medium hover:bg-accent-700 transition-all duration-300 hover:shadow-lg"
            >
              Contact
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
