import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { Briefcase, Calendar, MapPin, ArrowRight } from 'lucide-react'

const useIsVisible = (ref) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.unobserve(entry.target)
      }
    })

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [ref])

  return isVisible
}

const Experience = () => {
  const ref = useRef(null)
  const isVisible = useIsVisible(ref)

  const experiences = [
    {
      id: 1,
      role: 'Python Intern Trainee',
      company: 'Dezignolics Web & Software Company',
      duration: 'May 2024 – June 2024',
      location: 'Mumbai, Maharashtra',
      description:
        'Designed and developed a scalable web scraping and data processing system using Python, BeautifulSoup, Pandas, and MySQL to automate product listings ingestion.',
      achievements: [
        'Automated extraction and management of 5,000+ product listings',
        'Delivered data cleaning pipelines with duplicate detection and integrity validation',
        'Reduced manual intervention by 60% and improved data reliability by 40%',
      ],
      technologies: ['Python', 'BeautifulSoup', 'Pandas', 'MySQL'],
    },
    {
      id: 2,
      role: 'AI & Automation Intern',
      company: 'Next Leap Analytics Pvt Ltd.',
      duration: 'June 2025 – July 2025',
      location: 'Mumbai, Maharashtra',
      description:
        'Built AI-assisted content processing workflows to automate quality checks, validation, and anomaly detection for enterprise content validation.',
      achievements: [
        'Reduced review turnaround time by 30%',
        'Improved validation accuracy by 35%',
        'Minimized manual intervention by 40% through automation',
      ],
      technologies: ['Python', 'LLMs', 'HTML/CSS', 'Automation'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section
      id="experience"
      ref={ref}
      className="relative py-20 px-4 sm:px-6 lg:px-8 section-spacing"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg">Internships and real-world engineering impact</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="relative space-y-8"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500 md:left-1/2 md:transform md:-translate-x-1/2"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className={`relative md:w-1/2 ${index % 2 === 0 ? 'md:ml-0' : 'md:ml-auto'}`}
            >
              <div className="absolute left-0 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform -translate-x-2.5 mt-4 md:left-1/2 md:-translate-x-1/2"></div>

              <div className="glass p-6 rounded-3xl border border-white/10 hover:border-blue-500/30 ml-8 md:ml-0 transition-all duration-300">
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2 gap-3 flex-col sm:flex-row">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-500/20 rounded-2xl">
                        <Briefcase className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        <p className="text-blue-400 font-semibold">{exp.company}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 mb-4">{exp.description}</p>

                <div className="mb-4 space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="flex items-start gap-2 text-sm text-gray-300"
                    >
                      <ArrowRight className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>{achievement}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
