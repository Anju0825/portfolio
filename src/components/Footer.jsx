import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUp, Heart } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, url: 'https://github.com/Anju0825', label: 'GitHub' },
    { icon: <Linkedin className="w-5 h-5" />, url: 'https://www.linkedin.com/in/anjalimishra0825/', label: 'LinkedIn' },
    { icon: <Mail className="w-5 h-5" />, url: 'mailto:go4anjali08@gmail.com', label: 'Email' },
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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-b from-transparent to-blue-500/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-12 mb-12"
        >
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl font-bold gradient-text">Anjali</span>
            </div>
            <p className="text-gray-400 text-sm">
              Software engineer building intelligent systems, secure APIs, and AI-driven products.
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm flex items-center gap-2 group"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold text-white mb-6">Core Services</h4>
            <div className="space-y-3">
              {['AI/ML Engineering', 'Python Backends', 'Cloud Automation', 'Data Engineering'].map(
                (service) => (
                  <div
                    key={service}
                    className="text-gray-400 text-sm flex items-center gap-2"
                  >
                    <span className="text-blue-400">•</span>
                    {service}
                  </div>
                )
              )}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold text-white mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass border border-white/10 rounded-lg text-gray-400 hover:text-white hover:border-blue-500/50 transition-all duration-300"
                  title={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <p className="text-gray-500 text-xs">Available for internships, collaborations, and new roles.</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent mb-8"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <div className="text-gray-400 text-sm text-center sm:text-left">
            <p>
              © {currentYear} Anjali Mishra. All rights reserved.
            </p>
            <p className="flex items-center justify-center sm:justify-start gap-1 mt-1">
              Crafted with <Heart className="w-4 h-4 text-red-500" /> by Anjali Mishra
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="group p-3 glass border border-white/10 rounded-full text-gray-400 hover:text-blue-400 hover:border-blue-500/50 transition-all duration-300"
            title="Back to top"
          >
            <ArrowUp className="w-5 h-5 group-hover:animate-bounce" />
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-gray-600 mt-8"
        >
          <p>🚀 Powered by React, Tailwind CSS, and Framer Motion</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
