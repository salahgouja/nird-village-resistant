'use client'

import { motion } from 'framer-motion'
import { Shield, ArrowDown, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Shield className="h-20 w-20 text-nird-primary" />
            </motion.div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-nird-dark dark:text-white mb-6">
            Le Village Numérique
            <span className="block text-nird-primary">Résistant</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Face au <strong className="text-nird-dark dark:text-white">Goliath numérique</strong>, devenez un village résistant, 
            ingénieux et autonome. Découvrez la démarche <strong className="text-nird-dark dark:text-white">NIRD</strong> et 
            réduisez vos dépendances aux Big Tech.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg px-6 py-3 shadow-md border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-nird-accent" />
                <span className="font-semibold text-nird-dark dark:text-white">Numérique Inclusif</span>
              </div>
            </div>
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg px-6 py-3 shadow-md border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-nird-primary" />
                <span className="font-semibold text-nird-dark dark:text-white">Responsable</span>
              </div>
            </div>
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg px-6 py-3 shadow-md border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-nird-secondary" />
                <span className="font-semibold text-nird-dark dark:text-white">Durable</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center"
          >
            <ArrowDown className="h-8 w-8 text-nird-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

