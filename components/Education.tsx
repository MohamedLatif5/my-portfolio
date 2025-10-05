'use client'

import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa'

export default function Education() {
  return (
    <section id="education" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-900 dark:text-primary-50 mb-8">
            EDUCATION
          </h2>

          <div className="bg-white dark:bg-primary-800 p-8 rounded-lg border-2 border-primary-200 dark:border-primary-700 hover:border-accent-500 dark:hover:border-accent-400 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="text-4xl text-accent-600 mt-1">
                <FaGraduationCap />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-primary-900 dark:text-primary-50 mb-2">
                  B.Sc. in Computer Science
                </h3>
                <p className="text-xl text-primary-700 dark:text-primary-300 mb-2">University of the People</p>
                <p className="text-primary-500 dark:text-primary-400 mb-4">2019 – 2023</p>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-primary-200 dark:border-primary-600">
                  {[
                    'Programming (Java, Python)',
                    'Data Structures',
                    'Algorithms',
                    'Databases',
                    'Web Development',
                    'Computer Networks',
                  ].map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 bg-primary-50 dark:bg-primary-700 text-primary-600 dark:text-primary-300 rounded-md text-sm border border-primary-200 dark:border-primary-600"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
