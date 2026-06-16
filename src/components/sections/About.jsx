import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { Award, Code, Zap } from 'lucide-react'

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

const About = () => {
  const ref = useRef(null)
  const inView = useIsVisible(ref)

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
      id="about"
      ref={ref}
      className="relative py-20 px-4 sm:px-6 lg:px-8 section-spacing"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 text-lg">A practical AI/ML engineer shaping intelligent systems and cloud-ready solutions.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-12 items-start mb-16"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I am a Software Engineer with a B.Tech in Computer Science and Engineering from University of Mumbai. I bring strong expertise in Python, SQL, machine learning, and AI-powered problem solving.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I am passionate about applying technology to real-world challenges and continuously learning to stay ahead in the fast-changing world of innovation and digital transformation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6">
              <div className="glass p-5 rounded-3xl border border-white/10 shadow-xl shadow-blue-500/10">
                <Code className="w-8 h-8 text-blue-400 mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">Python Engineering</h3>
                <p className="text-gray-400 text-sm">Backend systems, automation, and data pipelines.</p>
              </div>
              <div className="glass p-5 rounded-3xl border border-white/10 shadow-xl shadow-purple-500/10">
                <Zap className="w-8 h-8 text-purple-400 mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">AI & ML Focus</h3>
                <p className="text-gray-400 text-sm">Designing models for intelligent automation and prediction.</p>
              </div>
              <div className="glass p-5 rounded-3xl border border-white/10 shadow-xl shadow-cyan-500/10">
                <Award className="w-8 h-8 text-cyan-400 mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">Cloud-Ready</h3>
                <p className="text-gray-400 text-sm">Building scalable systems for AWS and production deployment.</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass p-10 rounded-3xl border border-white/10 shadow-2xl shadow-slate-950/30">
            <h3 className="text-2xl font-bold mb-6 text-white">Career Objective</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              To deliver impactful AI-driven solutions and scalable engineering systems that accelerate business outcomes while driving innovation across data, automation, and cloud infrastructure.
            </p>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <span className="mt-1 w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></span>
                <p className="text-gray-300">Develop AI and ML systems that automate workflows and enhance decision-making.</p>
              </div>
              <div className="flex gap-3 items-start">
                <span className="mt-1 w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></span>
                <p className="text-gray-300">Build secure Python backend services with strong data integrity and API design.</p>
              </div>
              <div className="flex gap-3 items-start">
                <span className="mt-1 w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></span>
                <p className="text-gray-300">Bridge machine learning and cloud technologies to create production-grade solutions.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="glass p-8 rounded-3xl border border-white/10"
        >
          <h3 className="text-2xl font-bold mb-6">Core Strengths</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'Problem Solving',
              'AI/ML Development',
              'Backend APIs',
              'Cloud Architecture',
              'Data Engineering',
              'Model Optimization',
              'Automation',
              'Team Collaboration',
            ].map((strength) => (
              <motion.div
                key={strength}
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 p-4 rounded-3xl border border-white/10 hover:bg-white/5 transition-all duration-300"
              >
                <span className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></span>
                <span className="text-gray-300">{strength}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
