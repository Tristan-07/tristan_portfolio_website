'use client'

import { motion } from 'framer-motion'
import { 
  Code, 
  Palette, 
  Smartphone, 
  Database, 
  Layout,
  Server,
  Figma,
  PenTool,
  Monitor,
  Cloud
} from 'lucide-react'

const skillCategories = [
  {
    title: 'Web Development',
    icon: Code,
    skills: [
      { name: 'HTML/CSS', level: 98 },
      { name: 'JavaScript/TypeScript', level: 95 },
      { name: 'React/Next.js', level: 92 },
      { name: 'Node.js', level: 88 },
      { name: 'Tailwind CSS', level: 95 },
    ]
  },
  {
    title: 'UI/UX Design',
    icon: Palette,
    skills: [
      { name: 'Figma', level: 90 },
      { name: 'Adobe XD', level: 85 },
      { name: 'Wireframing', level: 92 },
      { name: 'Prototyping', level: 88 },
      { name: 'User Research', level: 85 },
    ]
  },
  {
    title: 'Graphic Design',
    icon: PenTool,
    skills: [
      { name: 'Adobe Photoshop', level: 90 },
      { name: 'Illustrator', level: 85 },
      { name: 'Logo Design', level: 92 },
      { name: 'Brand Identity', level: 88 },
      { name: 'Print Design', level: 80 },
    ]
  },
  {
    title: 'Programming',
    icon: Monitor,
    skills: [
      { name: 'Python', level: 85 },
      { name: 'PHP', level: 90 },
      { name: 'SQL', level: 88 },
      { name: 'Git/Version Control', level: 92 },
      { name: 'REST APIs', level: 90 },
    ]
  },
  {
    title: 'Database Management',
    icon: Database,
    skills: [
      { name: 'MySQL', level: 90 },
      { name: 'MongoDB', level: 85 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'Database Design', level: 88 },
      { name: 'Data Modeling', level: 85 },
    ]
  },
  {
    title: 'Other Skills',
    icon: Cloud,
    skills: [
      { name: 'SEO Optimization', level: 85 },
      { name: 'Digital Marketing', level: 80 },
      { name: 'Project Management', level: 88 },
      { name: 'Agile/Scrum', level: 85 },
      { name: 'Client Communication', level: 95 },
    ]
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section relative bg-dark-100">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="container-custom relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 font-semibold tracking-wider uppercase text-sm">My Skills</span>
          <h2 className="heading mt-2">
            <span className="gradient-text">Expertise </span>
            <span className="text-white">& Capabilities</span>
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="p-6 rounded-3xl glass card-hover"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 rounded-xl bg-primary-500/10">
                  <category.icon className="w-6 h-6 text-primary-500" />
                </div>
                <h3 className="text-lg font-semibold text-white">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-400 text-sm">{skill.name}</span>
                      <span className="text-primary-500 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: catIndex * 0.1 + skillIndex * 0.1 }}
                        className="progress-fill"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
