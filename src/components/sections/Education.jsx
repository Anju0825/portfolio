import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { BookOpen, Award, Calendar } from 'lucide-react'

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

const Education = () => {
  const ref = useRef(null)
  const isVisible = useIsVisible(ref)

  const education = [
    {
      id: 1,
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'University of Mumbai',
      duration: '2022 - 2026',
      achievements: ['GPA: 8.5/10', 'Strong foundation in AI/ML & cloud systems'],
      courses: ['Machine Learning', 'Data Structures', 'Algorithms', 'Cloud Computing', 'Database Systems'],
    },
    {
      id: 2,
      degree: '12th HSC',
      institution: 'Sainath Junior College, Vashi, Navi Mumbai',
      duration: '2021',
      achievements: ['77.08% in Maharashtra State Board', 'Advanced mathematics and computer science focus'],
      courses: ['Mathematics', 'Physics', 'Computer Science'],
    },
    {
      id: 3,
      degree: '10th SSC',
      institution: 'Sainath English High School, Vashi, Navi Mumbai',
      duration: '2019',
      achievements: ['88.20% in Maharashtra State Board', 'High academic performance in science and math'],
      courses: ['Science', 'Mathematics', 'Computer Applications'],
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
      id="education"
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
            Education <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-gray-400 text-lg">Academic milestones fueling my AI and software journey</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="glass p-8 rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all duration-300 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-2xl">
                    {index === 0 ? (
                      <BookOpen className="w-6 h-6 text-blue-400" />
                    ) : (
                      <Award className="w-6 h-6 text-green-400" />
                    )}
                  </div>
                  <div className="flex items-center text-sm text-gray-400 gap-1">
                    <Calendar className="w-4 h-4" />
                    {edu.duration}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                  {edu.degree}
                </h3>
                <p className="text-blue-400 font-semibold mb-4">{edu.institution}</p>

                <div className="mb-6 space-y-2 flex-1">
                  {edu.achievements.map((achievement) => (
                    <div key={achievement} className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      {achievement}
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs text-gray-400 mb-3 font-semibold">Key Subjects</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.slice(0, 3).map((course) => (
                      <span
                        key={course}
                        className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Education
