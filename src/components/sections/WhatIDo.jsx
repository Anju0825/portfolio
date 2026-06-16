import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { Brain, Database, Cloud } from 'lucide-react'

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

const WhatIDo = () => {
  const ref = useRef(null)
  const isVisible = useIsVisible(ref)

  const services = [
    {
      icon: <Database className="w-12 h-12" />,
      title: 'Software Development',
      description: 'Python development, backend architecture, API design, database management, and secure engineering.',
      color: 'from-blue-500 to-cyan-500',
      items: ['Python Development', 'Backend Development', 'API Development', 'Database Management'],
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: 'AI & Machine Learning',
      description: 'ML modeling, data analysis, NLP solutions, and AI-powered workflows for intelligent systems.',
      color: 'from-purple-500 to-pink-500',
      items: ['Machine Learning Models', 'Data Analysis', 'NLP Applications', 'AI-powered Solutions'],
    },
    {
      icon: <Cloud className="w-12 h-12" />,
      title: 'Cloud & DevOps',
      description: 'AWS cloud architecture, deployment automation, scalable infrastructure, and production reliability.',
      color: 'from-indigo-500 to-violet-500',
      items: ['AWS Cloud', 'Deployment', 'Scalability', 'Cloud Architecture'],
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section
      id="whatido"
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
            What I <span className="gradient-text">Do</span>
          </h2>
          <p className="text-gray-400 text-lg">Modern engineering across AI, Python systems, and cloud-powered products.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="glass p-8 rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-300 h-full">
                <div
                  className={`w-16 h-16 rounded-3xl bg-gradient-to-r ${service.color} p-3 mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className="text-white">{service.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:gradient-text transition-all duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 transition-colors duration-300"
                    >
                      {item}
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

export default WhatIDo
