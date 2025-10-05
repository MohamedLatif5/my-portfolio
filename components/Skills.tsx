'use client'

import { motion } from 'framer-motion'

export default function Skills() {
  const skills = [
    'JavaScript', 'TypeScript', 'Python', 'PHP', 'Rust',
    'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Prisma',
    'React.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS',
    'Git', 'GitHub', 'Docker', 'AWS', 'Linux'
  ]

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-900 dark:text-primary-50 mb-8">
            SKILLS
          </h2>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-white dark:bg-primary-800 border-2 border-primary-200 dark:border-primary-700 text-primary-700 dark:text-primary-300 rounded-lg hover:border-accent-500 dark:hover:border-accent-400 hover:text-accent-600 transition-all duration-300 font-medium"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
