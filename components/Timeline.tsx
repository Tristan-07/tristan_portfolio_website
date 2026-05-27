'use client'

import { motion } from 'framer-motion'
import { 
  Briefcase, 
  GraduationCap, 
  Award,
  Calendar,
  MapPin
} from 'lucide-react'

const experiences = [
  {
    type: 'work',
    title: 'Full Stack Web Developer',
    company: 'Freelance',
    location: 'Remote',
    period: '2022 - Present',
    description: 'Developing custom websites and web applications for clients worldwide. Specializing in modern frameworks and responsive design.',
  },
  {
    type: 'work',
    title: 'UI/UX Designer',
    company: 'Digital Agency',
    location: 'Philippines',
    period: '2019 - 2020',
    description: 'Creating user-centered designs for web and mobile applications. Conducting user research and usability testing.',
  },
  {
    type: 'work',
    title: 'Junior Web Developer',
    company: 'Tech Startup',
    location: 'Philippines',
    period: '2018 - 2019',
    description: 'Assisted in building responsive websites and learning modern web technologies. Collaborated with senior developers.',
  },
  {
    type: 'certification',
    title: 'Full Stack Web Development Certification',
    company: 'Udemy',
    location: 'Online',
    period: '2023',
    description: 'Completed comprehensive course on modern web development including React, Node.js, and MongoDB.',
  },
  {
    type: 'certification',
    title: 'UI/UX Design Masterclass',
    company: 'Figma',
    location: 'Online',
    period: '2022',
    description: 'Advanced training in user interface design and prototyping with Figma.',
  },
  {
    type: 'education',
    title: 'Bachelor of Science in Information Technology',
    company: 'Agusan del Sur State College',
    location: 'Agusan del Sur',
    period: '2014 - 2018',
    description: 'Studied computer science fundamentals, programming, and information systems. Graduated with honors.',
  },
  {
    type: 'education',
    title: 'High School Diploma',
    company: 'Veruela National High School',
    location: 'Veruela, Agusan del Sur',
    period: '2010 - 2014',
    description: ' Completed secondary education with focus on sciences and technology.',
  },
]

const getIcon = (type: string) => {
  switch (type) {
    case 'work':
      return Briefcase
    case 'education':
      return GraduationCap
    case 'certification':
      return Award
    default:
      return Briefcase
  }
}

export default function Timeline() {
  return (
    <section id="timeline" className="section relative bg-dark-100">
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
          <span className="text-primary-500 font-semibold tracking-wider uppercase text-sm">Experience</span>
          <h2 className="heading mt-2">
            <span className="gradient-text">My Journey </span>
            <span className="text-white">& Progress</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block timeline-line left-1/2 transform -translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((item, index) => {
              const Icon = getIcon(item.type)
              const isLeft = index % 2 === 0

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 z-10">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`ml-12 lg:ml-0 lg:w-5/12 ${
                    isLeft ? 'lg:mr-auto' : 'lg:ml-auto'
                  }`}>
                    <div className="p-6 rounded-2xl glass card-hover">
                      {/* Type Badge */}
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${
                        item.type === 'work' 
                          ? 'bg-primary-500/20 text-primary-500' 
                          : item.type === 'education'
                          ? 'bg-accent-500/20 text-accent-500'
                          : 'bg-pink-500/20 text-pink-500'
                      }`}>
                        {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                      </span>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>

                      {/* Company */}
                      <p className="text-primary-500 font-medium mb-2">{item.company}</p>

                      {/* Description */}
                      <p className="text-gray-400 text-sm mb-4">{item.description}</p>

                      {/* Period & Location */}
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{item.period}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
