"use client";

import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "Tal3a Sports App",
      period: "Jun 2025 – Present",
      description:
        "Co-developed backend and frontend for Tal3a, a sports application that successfully qualified for the ICP Africa Regional Round. Deployed live on the ICP blockchain network with decentralized sports data management.",
      tech: ["Node.js", "TypeScript", "Rust", "React", "ICP Blockchain"],
      liveLink: "https://b4dab-dqaaa-aaaai-atlha-cai.icp0.io/",
    },
    {
      title: "FlowCommerce",
      period: "Ongoing",
      description:
        "Full-stack, production-grade e-commerce system built from the ground up. Features product management, user accounts, order flows, authentication, and containerized deployment with Docker.",
      tech: ["Node.js", "TypeScript", "Express.js", "MongoDB", "Docker"],
      githubLink: "https://github.com/MohamedLatif5/FlowCommerce",
    },
    {
      title: "Books Recommendation App",
      period: "2024",
      description:
        "DEPI graduation project. A web app providing personalized book recommendations with advanced search, filtering by language and relevance, pagination, and Google Books API integration.",
      tech: [
        "React",
        "JavaScript",
        "Context API",
        "Bootstrap",
        "Axios",
        "Google Books API",
      ],
      liveLink: "https://mohamedlatif5.github.io/Books-Recommendation-App/",
      githubLink: "https://github.com/MohamedLatif5/Books-Recommendation-App",
    },
    {
      title: "FocusFlow: To-Do App",
      period: "2024",
      description:
        "RESTful API with full CRUD task management, user authentication with JWT and bcrypt, validation rules, and centralized error handling.",
      tech: ["Node.js", "Express.js", "TypeScript", "MongoDB", "JWT"],
      githubLink: "https://github.com/MohamedLatif5/FocusFlow-To-DoApp",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 section-light">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-900 dark:text-primary-50 mb-8">
            PROJECTS
          </h2>

          <div className="space-y-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-primary-800 p-6 rounded-lg border-2 border-primary-200 dark:border-primary-700 hover:border-accent-500 dark:hover:border-accent-400 transition-all duration-300 hover:shadow-lg dark:hover:shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-primary-900 dark:text-primary-50 mb-1">
                      {project.title}
                    </h3>
                    <p className="text-primary-500 dark:text-primary-400 text-sm mb-3">
                      {project.period}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors text-sm font-medium"
                      >
                        <FaExternalLinkAlt /> Live
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-primary-700 dark:bg-primary-600 text-white rounded-lg hover:bg-primary-800 dark:hover:bg-primary-700 transition-colors text-sm font-medium"
                      >
                        <FaGithub /> GitHub
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-primary-700 dark:text-primary-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-50 dark:bg-primary-700 text-primary-600 dark:text-primary-300 rounded-md text-sm border border-primary-200 dark:border-primary-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
