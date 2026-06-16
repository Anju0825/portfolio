import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { Github, ExternalLink } from 'lucide-react'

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

const Projects = () => {
  const ref = useRef(null)
  const isVisible = useIsVisible(ref)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Financial Document Management System',
      description:
        'Built a secure financial document system with RAG capabilities, role-based access, and semantic search for enterprise reporting.',
      technologies: ['Python', 'FastAPI', 'LangChain', 'Qdrant', 'SQLAlchemy'],
      categories: ['AI/ML', 'Python', 'Cloud'],
      image: '📄',
      features: ['Semantic Search', 'RBAC Security', 'Document Chunking', 'AI Retrieval'],
      github: 'https://github.com/Anju0825/Rag-pipeline',
      demo: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'AI-Driven Online Proctoring',
      description:
        'Developed a proctoring system with real-time face detection, browser monitoring, and suspicious activity tracking.',
      technologies: ['Python', 'Flask', 'OpenCV', 'SQLite', 'JavaScript'],
      categories: ['AI/ML', 'Python'],
      image: '🎥',
      features: ['Face Detection', 'Candidate Tracking', 'Suspicious Activity Monitoring', 'Secure Logs'],
      github: 'https://github.com/Anju0825/online-proctoring-exam',
      demo: '#',
      featured: true,
    },
    {
      id: 3,
      title: 'Hybrid AI Library Assistant',
      description:
        'Created a hybrid assistant combining BERT/GPT, ELIZA, and LMS APIs for smarter library services and user management.',
      technologies: ['Python', 'BERT', 'GPT', 'LMS API'],
      categories: ['AI/ML', 'Python'],
      image: '📚',
      features: ['NLP Query Handling', 'Real-time LMS Access', 'Hybrid Chatbot', 'Improved Response Relevance'],
      github: '#',
      demo: '#',
      featured: true,
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description:
        'Modern developer portfolio built with React, Tailwind CSS, and Framer Motion for a premium recruiter-friendly experience.',
      technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
      categories: ['Web Development'],
      image: '🌐',
      features: ['Glassmorphism', 'Smooth Animations', 'Responsive Layout', 'Performance Focus'],
      github: '#',
      demo: '#',
      featured: false,
    },
  ]

  const categories = ['all', 'AI/ML', 'Web Development', 'Python', 'Cloud']

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((project) => project.categories.includes(selectedCategory))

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section
      id="projects"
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
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">Showcasing high-impact AI and engineering work</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/50'
                  : 'glass border border-white/10 text-gray-300 hover:border-white/30'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass rounded-3xl border border-white/10 overflow-hidden hover:border-blue-500/30 transition-all duration-300 h-full flex flex-col card-hover">
                <div className="relative h-40 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center overflow-hidden">
                  <span className="text-6xl transform group-hover:scale-110 transition-transform duration-300">
                    {project.image}
                  </span>
                  {project.featured && (
                    <span className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold rounded-full">
                      Featured
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 flex-1">{project.description}</p>

                  <div className="mb-4 space-y-2">
                    {project.features.slice(0, 2).map((feature) => (
                      <div key={feature} className="flex items-center text-xs text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2"></span>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-white/10">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
                    >
                      <Github className="w-4 h-4" />
                      <span className="text-xs">Code</span>
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors duration-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-xs">Live</span>
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 inline-block"
          >
            Contact for More Projects
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
