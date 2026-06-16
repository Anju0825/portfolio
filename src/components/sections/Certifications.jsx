import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { Award, ExternalLink } from 'lucide-react'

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

const Certifications = () => {
  const ref = useRef(null)
  const isVisible = useIsVisible(ref)

  const certifications = [
    {
      id: 1,
      name: 'AWS Cloud Practitioner Essentials',
      issuer: 'Amazon Web Services',
      date: 'May 2026',
      credentialId: 'AWS-CP-2026',
      skills: ['AWS Cloud', 'Infrastructure', 'Deployment', 'Cloud Literacy'],
      icon: '☁️',
      color: 'from-blue-500 to-cyan-500',
      url: '#',
    },
    {
      id: 2,
      name: 'Python Development Certification',
      issuer: 'Coursera',
      date: 'April 2025',
      credentialId: 'COURSE-PI-2025',
      skills: ['Python', 'Flask', 'FastAPI', 'Automation'],
      icon: '🐍',
      color: 'from-green-500 to-emerald-500',
      url: '#',
    },
    {
      id: 3,
      name: 'AI & Machine Learning Certification',
      issuer: 'edX',
      date: 'December 2025',
      credentialId: 'EDX-AIML-2025',
      skills: ['Machine Learning', 'NLP', 'Model Training', 'Data Analysis'],
      icon: '🧠',
      color: 'from-purple-500 to-pink-500',
      url: '#',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="certifications"
      ref={ref}
      className="relative py-20 px-4 sm:px-6 lg:px-8 section-spacing"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-gray-400 text-lg">Verified achievements supporting software engineering and AI delivery</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group"
            >
              <motion.a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block glass p-6 rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all duration-300 h-full relative overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {cert.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                    {cert.name}
                  </h3>
                  <p className="text-blue-400 text-sm font-semibold mb-2">{cert.issuer}</p>
                  <p className="text-gray-400 text-xs mb-4">{cert.date}</p>

                  <div className="mb-4 p-3 bg-white/5 rounded-lg border border-white/10 group-hover:border-blue-500/30 transition-colors duration-300">
                    <p className="text-gray-500 text-xs font-mono">{cert.credentialId}</p>
                  </div>

                  <div className="mb-4 space-y-2">
                    {cert.skills.map((skill) => (
                      <div key={skill} className="flex items-center gap-2 text-xs text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-400"></span>
                        {skill}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                    View Credential
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>

                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-blue-500/50 transition-all duration-300 pointer-events-none" />
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 glass p-8 rounded-3xl border border-white/10 text-center"
        >
          <Award className="w-8 h-8 text-yellow-400 mx-auto mb-4" />
          <p className="text-gray-300 mb-4">
            Constantly building cloud, Python, and AI credentials to support modern engineering and deployment at scale.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          >
            Explore More
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
