'use client'

import { motion } from 'framer-motion'
import { 
  Globe, 
  Smartphone, 
  Palette, 
  Code, 
  Layout,
  Database,
  ShoppingCart,
  Search,
  Zap,
  Shield,
  RefreshCw,
  HeadphonesIcon
} from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Custom websites built with modern technologies. Fast, secure, and fully responsive designs that represent your brand perfectly.',
    features: ['Custom Design', 'Responsive Layout', 'SEO Optimized', 'Fast Loading'],
    price: 'From $3',
    popular: true
  },
  {
    icon: Smartphone,
    title: 'Mobile App Design',
    description: 'Beautiful and intuitive mobile app interfaces. User-centered designs that engage your customers and enhance user experience.',
    features: ['iOS & Android', 'UI/UX Design', 'Prototyping', 'User Research'],
    price: 'From $3',
    popular: false
  },
  {
    icon: Palette,
    title: 'Brand & Logo Design',
    description: 'Memorable brand identities that set you apart. Professional logos and brand guidelines that Tell your unique story.',
    features: ['Logo Design', 'Brand Guidelines', 'Color Theory', 'Typography'],
    price: 'From $3',
    popular: false
  },
  {
    icon: Code,
    title: 'API Integration',
    description: 'Seamless integration of third-party APIs. Connect your systems and automate workflows for better efficiency.',
    features: ['REST APIs', 'GraphQL', 'Third-party Apps', 'Automation'],
    price: 'From $3',
    popular: false
  },
  {
    icon: Layout,
    title: 'Admin Dashboard',
    description: 'Powerful admin panels and dashboard systems. Manage your business data with intuitive interfaces and real-time analytics.',
    features: ['Data Visualization', 'User Management', 'Analytics', 'Reports'],
    price: 'From $3',
    popular: false
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description: 'Full-featured online stores that drive sales. Secure payment processing and inventory management included.',
    features: ['Payment Gateway', 'Inventory Management', 'Order Tracking', 'Marketing Tools'],
    price: 'From $3',
    popular: true
  },
]

export default function Services() {
  return (
    <section id="services" className="section relative">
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
          <span className="text-primary-500 font-semibold tracking-wider uppercase text-sm">Services</span>
          <h2 className="heading mt-2">
            <span className="gradient-text">How I Can </span>
            <span className="text-white">Help You</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-6 rounded-3xl glass card-hover group ${
                service.popular ? 'border-2 border-primary-500' : ''
              }`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-primary-500 text-white text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 mb-6 inline-block group-hover:scale-110 transition-transform">
                <service.icon className="w-8 h-8 text-primary-500" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>

              {/* Description */}
              <p className="text-gray-400 mb-4">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center space-x-2 text-gray-400 text-sm">
                    <Zap className="w-4 h-4 text-primary-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Price & CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="gradient-text font-bold text-lg">{service.price}</span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-full bg-primary-500/10 text-primary-500 hover:bg-primary-500 hover:text-white transition-all"
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Services Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 p-8 rounded-3xl glass text-center"
        >
          <HeadphonesIcon className="w-12 h-12 text-primary-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Need Something Special?</h3>
          <p className="text-gray-400 mb-6">
            I offer custom solutions tailored to your unique needs. Let's discuss your project!
          </p>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center space-x-2 cursor-pointer"
          >
            <span>Discuss Your Project</span>
            <Zap className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
