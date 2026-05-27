'use client'

import { motion } from 'framer-motion'
import { 
  Home, 
  User, 
  Briefcase, 
  Code, 
  Folder, 
  MessageCircle,
  Mail,
  Facebook,
  Github,
  Linkedin,
  Instagram,
  Heart
} from 'lucide-react'

const quickLinks = [
  { name: 'Home', href: '#home', icon: Home },
  { name: 'About', href: '#about', icon: User },
  { name: 'Skills', href: '#skills', icon: Code },
  { name: 'Services', href: '#services', icon: Briefcase },
  { name: 'Portfolio', href: '#portfolio', icon: Folder },
  { name: 'Contact', href: '#contact', icon: MessageCircle },
]

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Github, label: 'GitHub', href: 'https://github.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
]

const currentYear = new Date().getFullYear()

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.slice(1))
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="section bg-dark-100 pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="container-custom relative">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">JD</span>
              </div>
              <span className="text-white font-bold text-lg">JD</span>
            </div>
            <p className="text-gray-400 mb-4">
              Full Stack Web Developer & Creative Designer dedicated to creating stunning digital experiences.
            </p>
            <a 
href="mailto:dequinatristan82@gmail.com"
              className="inline-flex items-center space-x-2 text-primary-500 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
<span>dequinatristan82@gmail.com</span>
              <span>sallydequina4@gmail.com</span>
            </a>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="flex items-center space-x-2 text-gray-400 hover:text-primary-500 transition-colors"
                  >
                    <link.icon className="w-4 h-4" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Services</h3>
            <ul className="space-y-3 text-gray-400">
              <li>Website Development</li>
              <li>Mobile App Design</li>
              <li>Brand & Logo Design</li>
              <li>API Integration</li>
              <li>Admin Dashboard</li>
              <li>E-Commerce Solutions</li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Follow Me</h3>
            <div className="flex space-x-3 mb-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="p-3 rounded-full glass hover:bg-primary-500/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400 hover:text-primary-500" />
                </motion.a>
              ))}
            </div>
            <p className="text-gray-400 text-sm">
              Let's connect and create something amazing together!
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} Julianne Tristan Dequina. All Rights Reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center justify-center md:justify-end space-x-1">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
            <span>and</span>
            <span className="gradient-text">Passion</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
