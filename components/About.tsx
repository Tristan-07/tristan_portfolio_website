'use client'

import { motion } from 'framer-motion'
import { 
  Download, 
  Award, 
  Users, 
  Clock, 
  MapPin,
  Mail,
  Phone,
  Calendar,
  Heart,
  Lightbulb,
  Target,
  Zap
} from 'lucide-react'

const highlights = [
  { icon: Award, label: '2 Years Experience', description: 'In web development' },
  { icon: Users, label: '5+ Happy Clients', description: 'Freelance projects' },
  { icon: Zap, label: '100+ Projects Completed', description: 'Successful delivery' },
  { icon: Target, label: '98% Success Rate', description: 'On client satisfaction' },
]

const values = [
  { 
    icon: Heart, 
    title: 'Passion for Excellence', 
    description: 'Every project receives my full dedication and attention to detail, ensuring exceptional results that exceed expectations.' 
  },
  { 
    icon: Lightbulb, 
    title: 'Innovation & Creativity', 
    description: 'I embrace new technologies and creative approaches to solve complex problems and deliver modern solutions.' 
  },
  { 
    icon: Target, 
    title: 'Client-Focused Results', 
    description: 'Your goals become my mission. I work closely with you to understand your vision and transform it into reality.' 
  },
]

export default function About() {
  return (
    <section id="about" className="section relative">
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
          <span className="text-primary-500 font-semibold tracking-wider uppercase text-sm">About Me</span>
          <h2 className="heading mt-2">
            <span className="gradient-text">Turning Ideas Into </span>
            <span className="text-white">Digital Reality</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Personal Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Personal Card */}
            <div className="p-8 rounded-3xl glass gradient-border">
              <h3 className="text-2xl font-bold text-white mb-6">Who I Am</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                I'm <span className="text-primary-500 font-semibold">Julianne Tristan Dequina</span>, a passionate Full Stack Web Developer and Creative Designer based in Poblacion, Veruela, Agusan del Sur.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                2nd year BSIT student with 2 years of freelance experience in the digital industry. I specialize in creating stunning websites, intuitive user interfaces, and comprehensive digital solutions that help businesses thrive online.
              </p>
              <p className="text-gray-400 leading-relaxed">
                My mission is to transform ideas into powerful digital experiences that not only look beautiful but also drive real results for your business. I believe in the power of clean code, thoughtful design, and strategic thinking.
              </p>
            </div>

            {/* Contact Info */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl glass">
                <MapPin className="w-6 h-6 text-primary-500 mb-2" />
                <p className="text-gray-400 text-sm">Location</p>
                <p className="text-white font-medium">Veruela, Agusan del Sur</p>
              </div>
              <div className="p-4 rounded-2xl glass">
                <Mail className="w-6 h-6 text-primary-500 mb-2" />
                <p className="text-gray-400 text-sm">Email</p>
<p className="text-white font-medium">dequinatristan82@gmail.com</p>
              </div>
              <div className="p-4 rounded-2xl glass">
                <Phone className="w-6 h-6 text-primary-500 mb-2" />
                <p className="text-gray-400 text-sm">Phone</p>
                <p className="text-white font-medium">09262944465</p>
              </div>
              <div className="p-4 rounded-2xl glass">
                <Calendar className="w-6 h-6 text-primary-500 mb-2" />
                <p className="text-gray-400 text-sm">Available</p>
                <p className="text-white font-medium">Full Time</p>
              </div>
            </div>

            {/* Download CV Button */}
            <motion.a
              href="/julianne-tristan-dequina-cv.txt"
              download
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary inline-flex items-center space-x-2 w-full sm:w-auto justify-center cursor-pointer"
              aria-label="Download CV"
            >
              <Download className="w-5 h-5" />
              <span>Download CV</span>
            </motion.a>
          </motion.div>

          {/* Right Column - Highlights & Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-6 rounded-2xl glass card-hover"
                >
                  <item.icon className="w-8 h-8 text-primary-500 mb-3" />
                  <p className="text-2xl font-bold text-white mb-1">{item.label}</p>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Values */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-4">My Values</h3>
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-4 p-6 rounded-2xl glass card-hover"
                >
                  <div className="p-3 rounded-xl bg-primary-500/10">
                    <value.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">{value.title}</h4>
                    <p className="text-gray-400 text-sm">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
