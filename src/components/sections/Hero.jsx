import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react'

const profileAssets = import.meta.glob('../../assets/profile.*', {
  eager: true,
  as: 'url',
})

const profileImage = Object.entries(profileAssets)
  .sort(([a], [b]) => {
    const order = ['.png', '.jpg', '.jpeg', '.svg']
    const extA = a.slice(a.lastIndexOf('.')).toLowerCase()
    const extB = b.slice(b.lastIndexOf('.')).toLowerCase()
    return order.indexOf(extA) - order.indexOf(extB)
  })
  .map(([, url]) => url)[0] ?? ''

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const fullText = 'Software Engineer | AI/ML Enthusiast | Python Developer'

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.substring(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const scrollVariants = {
    animate: {
      y: [0, 10, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
      },
    },
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-8 right-10 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-16 left-6 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full overflow-hidden glass border-2 border-blue-400/30 p-1">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Anjali Mishra"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-900/80 text-white text-3xl font-semibold">
                AM
              </div>
            )}
          </div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          Hi, I'm <span className="gradient-text">Anjali Mishra</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 h-10 min-h-10"
        >
          <span className="text-blue-400">{'>'}</span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            {displayText}
            <span className="text-blue-400 animate-pulse">|</span>
          </span>
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          B.Tech graduate from University of Mumbai. I build AI-powered systems, secure Python backends, and cloud-native solutions for real-world business challenges.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          >
            View Projects
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-8 py-3 glass border border-white/20 text-white font-semibold rounded-lg hover:border-white/40 transition-all duration-300"
          >
            Download Resume
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-8 py-3 glass border border-purple-500/30 text-white font-semibold rounded-lg hover:border-purple-500/60 transition-all duration-300"
          >
            Contact Me
          </motion.a>
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center gap-6 mb-10">
          <motion.a
            whileHover={{ y: -5, scale: 1.2 }}
            href="https://www.linkedin.com/in/anjalimishra0825/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass border border-white/10 text-blue-400 rounded-lg hover:border-blue-500/50 hover:text-blue-300 transition-all duration-300"
          >
            <Linkedin className="w-6 h-6" />
          </motion.a>
          <motion.a
            whileHover={{ y: -5, scale: 1.2 }}
            href="https://github.com/Anju0825"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 glass border border-white/10 text-gray-300 rounded-lg hover:border-white/50 hover:text-white transition-all duration-300"
          >
            <Github className="w-6 h-6" />
          </motion.a>
          <motion.a
            whileHover={{ y: -5, scale: 1.2 }}
            href="mailto:go4anjali08@gmail.com"
            className="p-3 glass border border-white/10 text-purple-400 rounded-lg hover:border-purple-500/50 hover:text-purple-300 transition-all duration-300"
          >
            <Mail className="w-6 h-6" />
          </motion.a>
        </motion.div>

        <motion.div variants={scrollVariants} animate="animate" className="flex justify-center mt-8">
          <div className="p-2 glass border border-white/10 rounded-full">
            <ArrowDown className="w-6 h-6 text-blue-400" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
