'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Briefcase, 
  Users, 
  Clock, 
  Award,
  Star,
  Trophy,
  Target,
  Zap
} from 'lucide-react'

const stats = [
  { icon: Briefcase, value: 100, label: 'Projects Completed', suffix: '+' },
  { icon: Users, value: 5, label: 'Happy Clients', suffix: '+' },
  { icon: Clock, value: 2, label: 'Years Experience', suffix: '+' },
  { icon: Target, value: 98, label: 'Success Rate', suffix: '%' },
]

const achievements = [
  { icon: Trophy, label: 'Top Rated Freelancer', description: 'Upwork', color: 'text-yellow-400' },
  { icon: Star, label: '100% Job Success', description: 'Upwork', color: 'text-green-400' },
  { icon: Award, label: 'Expert Certified', description: 'Upwork', color: 'text-primary-500' },
  { icon: Zap, label: 'Fast Delivery', description: 'On Time', color: 'text-accent-500' },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let current = 0
    const increment = value / 50
    const interval = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(interval)
      } else {
        setCount(Math.floor(current))
      }
    }, 30)
    return () => clearInterval(interval)
  }, [value])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="section relative">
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
          <span className="text-primary-500 font-semibold tracking-wider uppercase text-sm">Achievements</span>
          <h2 className="heading mt-2">
            <span className="gradient-text">Track Record </span>
            <span className="text-white">& Results</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-3xl glass text-center card-hover"
            >
              <stat.icon className="w-10 h-10 text-primary-500 mx-auto mb-4" />
              <div className="text-4xl font-bold gradient-text mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Upwork Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="p-8 rounded-3xl glass gradient-border"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            <span className="gradient-text">Upwork </span>
            <span>Achievements</span>
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="p-4 rounded-2xl inline-block mb-4"
                >
                  <achievement.icon className={`w-12 h-12 ${achievement.color}`} />
                </motion.div>
                <h4 className="text-white font-semibold mb-1">{achievement.label}</h4>
                <p className="text-gray-400 text-sm">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 text-lg">
            Committed to delivering <span className="text-primary-500 font-semibold">exceptional results</span> on every project.
            <br className="hidden sm:block" />
            Let's create something amazing together!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
