'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export default function Contact() {
  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Cairo, Egypt',
      link: null,
    },
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'mohamedlatif505@gmail.com',
      link: 'mailto:mohamedlatif505@gmail.com',
    },
    {
      icon: <FaPhone />,
      label: 'Phone',
      value: '+201102670074',
      link: 'tel:+201102670074',
    },
  ]

  const socialLinks = [
    {
      icon: <FaGithub />,
      label: 'GitHub',
      url: 'https://github.com/MohamedLatif5',
    },
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/MohamedLatif5',
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 section-light">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-900 dark:text-primary-50 mb-8">
            CONTACT
          </h2>

          <div className="space-y-6">
            {contactInfo.map((info) => (
              <div key={info.label} className="flex items-center gap-4">
                <div className="text-2xl text-accent-600">{info.icon}</div>
                <div>
                  <p className="text-primary-500 dark:text-primary-400 text-sm">{info.label}</p>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-primary-700 dark:text-primary-300 hover:text-accent-600 transition-colors text-lg"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-primary-700 dark:text-primary-300 text-lg">{info.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-primary-800 border-2 border-primary-200 dark:border-primary-700 rounded-lg hover:border-accent-500 dark:hover:border-accent-400 transition-all duration-300 hover:shadow-md dark:hover:shadow-xl"
              >
                <div className="text-2xl text-accent-600">{social.icon}</div>
                <span className="text-primary-700 dark:text-primary-300 font-medium">{social.label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-primary-200 dark:border-primary-700 text-center text-primary-600 dark:text-primary-400">
        <p className="mb-2">
          © {new Date().getFullYear()} Mohamed Eid Latif. All rights reserved.
        </p>
        <p className="text-sm">
          Built with Next.js, TypeScript, and Tailwind CSS
        </p>
      </footer>
    </section>
  )
}
