'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  ExternalLink, 
  Github, 
  Code, 
  Palette,
  Globe,
  Smartphone,
  Zap
} from 'lucide-react'
import Image from 'next/image'

const categories = ['All', 'Web Development', 'UI/UX Design', 'Mobile App', 'Branding']

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'A full-featured online shopping platform with secure payment processing, inventory management, and real-time analytics. Built with Next.js and integrated with Stripe.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    technologies: ['Next.js', 'Stripe', 'Tailwind CSS', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'Finance Dashboard',
    category: 'Web Development',
    description: 'A comprehensive financial dashboard for tracking investments, expenses, and budgets. Features interactive charts and real-time data visualization.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    technologies: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'Healthcare App UI',
    category: 'UI/UX Design',
    description: 'A modern healthcare application interface designed for ease of use. Features appointment scheduling, medical records, and telemedicine capabilities.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
    technologies: ['Figma', 'Prototyping', 'User Research'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'Food Delivery App',
    category: 'Mobile App',
    description: 'A cross-platform food delivery application with real-time tracking, push notifications, and seamless ordering experience.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
    technologies: ['React Native', 'Firebase', 'Google Maps API'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 5,
    title: 'Brand Identity Package',
    category: 'Branding',
    description: 'Complete brand identity for a tech startup including logo, color palette, typography, and brand guidelines. Modern and memorable visual representation.',
    image: 'https://images.unsplash.com/photo-1634942537034-253176c7d305?w=800',
    technologies: ['Illustrator', 'Photoshop', 'Brand Strategy'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 6,
    title: 'SaaS Landing Page',
    category: 'Web Development',
    description: 'A high-converting SaaS landing page with animated elements, feature showcases, and integrated lead generation forms.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52c?w=800',
    technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
  },
]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

  return (
    <section id="portfolio" className="section relative bg-dark-100">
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
          <span className="text-primary-500 font-semibold tracking-wider uppercase text-sm">Portfolio</span>
          <h2 className="heading mt-2">
            <span className="gradient-text">Featured </span>
            <span className="text-white">Projects</span>
          </h2>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-primary-500 text-white glow-primary'
                  : 'glass hover:bg-white/10 text-gray-400 hover:text-white'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="project-card cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-100/90 via-dark-100/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 rounded-full glass hover:bg-primary-500/20"
                      >
                        <ExternalLink className="w-5 h-5 text-white" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 rounded-full glass hover:bg-accent-500/20"
                      >
                        <Github className="w-5 h-5 text-white" />
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <p className="text-primary-500 text-sm mb-2">{project.category}</p>
                  <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="skill-badge text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-card p-8 rounded-3xl glass max-w-3xl max-h-[90vh] overflow-y-auto m-4"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full glass hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Project Image */}
              <div className="relative h-72 rounded-2xl overflow-hidden mb-6">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Project Details */}
              <p className="text-primary-500 text-sm mb-2">{selectedProject.category}</p>
              <h3 className="text-2xl font-bold text-white mb-4">{selectedProject.title}</h3>
              <p className="text-gray-400 mb-6">{selectedProject.description}</p>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="skill-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <motion.a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary inline-flex items-center space-x-2 cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Preview</span>
                </motion.a>
                <motion.a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary inline-flex items-center space-x-2 cursor-pointer"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
