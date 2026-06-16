import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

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

const SkillBar = ({ skill, level, delay }) => {
  const ref = useRef(null)
  const isVisible = useIsVisible(ref)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ delay, duration: 0.8 }}
      className="mb-6"
    >
      <div className="flex justify-between mb-2">
        <span className="text-gray-300 font-semibold">{skill}</span>
        <span className="text-blue-400 text-sm">{level}%</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${level}%` } : { width: 0 }}
          transition={{ delay: delay + 0.2, duration: 1, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
        />
      </div>
    </motion.div>
  )
}

const Skills = () => {
  const ref = useRef(null)
  const isVisible = useIsVisible(ref)

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', level: 96 },
        { name: 'SQL', level: 92 },
        { name: 'JavaScript', level: 84 },
        { name: 'HTML/CSS', level: 86 },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'React', level: 86 },
        { name: 'Tailwind CSS', level: 88 },
        { name: 'Flask', level: 90 },
        { name: 'LangChain', level: 82 },
      ],
    },
    {
      title: 'Databases & Tools',
      skills: [
        { name: 'MySQL', level: 88 },
        { name: 'PostgreSQL', level: 86 },
        { name: 'Git/GitHub', level: 94 },
        { name: 'VS Code', level: 96 },
      ],
    },
    {
      title: 'AI & ML',
      skills: [
        { name: 'Machine Learning', level: 90 },
        { name: 'NLP', level: 87 },
        { name: 'Data Analysis', level: 89 },
        { name: 'Generative AI', level: 84 },
      ],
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section
      id="skills"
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
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg">Core proficiencies and AI-driven tooling</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-12"
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="glass p-8 rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-8 text-white">{category.title}</h3>
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill.name}
                    level={skill.level}
                    delay={catIndex * 0.1 + skillIndex * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 glass p-8 rounded-3xl border border-white/10"
        >
          <h3 className="text-2xl font-bold mb-6 text-white">Additional Concepts & Tools</h3>
          <div className="flex flex-wrap gap-3">
            {[
              'OpenCV',
              'NumPy',
              'Pandas',
              'Scikit-learn',
              'FastAPI',
              'SQLite',
              'Prompt Engineering',
              'Model Training',
              'Model Evaluation',
              'OOPs',
              'REST APIs',
              'LLMs',
              'Docker',
              'Agile',
              'TensorFlow',
            ].map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-gray-300 rounded-full border border-blue-500/30 hover:border-blue-500/60 transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
