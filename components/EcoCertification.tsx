'use client'

import { motion } from 'framer-motion'
import { Award, CheckCircle2, FileText, Leaf, Shield, Globe } from 'lucide-react'

interface Certification {
  name: string
  status: 'obtained' | 'in-progress' | 'planned'
  description: string
  criteria: string[]
  icon: React.ReactNode
}

const certifications: Certification[] = [
  {
    name: 'Green Web Foundation',
    status: 'obtained',
    description: 'Certification d\'hébergement sur infrastructure alimentée en énergies renouvelables',
    criteria: [
      'Hébergement 100% énergie verte',
      'Datacenter certifié ISO 14001',
      'Compensation carbone active',
    ],
    icon: <Leaf className="h-8 w-8" />
  },
  {
    name: 'WCAG AAA',
    status: 'obtained',
    description: 'Conformité totale aux standards d\'accessibilité les plus stricts',
    criteria: [
      'Score d\'accessibilité 98%',
      'Tests avec lecteurs d\'écran validés',
      'Navigation clavier complète',
    ],
    icon: <Shield className="h-8 w-8" />
  },
  {
    name: 'EcoIndex',
    status: 'in-progress',
    description: 'Certification de performance environnementale des sites web',
    criteria: [
      'Score EcoIndex > 80/100',
      'Optimisation des ressources',
      'Réduction de l\'empreinte carbone',
    ],
    icon: <Globe className="h-8 w-8" />
  },
  {
    name: 'RGPD Compliance',
    status: 'obtained',
    description: 'Conformité totale au Règlement Général sur la Protection des Données',
    criteria: [
      'Privacy by Design intégré',
      'Minimisation des données collectées',
      'Transparence totale',
    ],
    icon: <Shield className="h-8 w-8" />
  },
  {
    name: 'Open Source Initiative',
    status: 'obtained',
    description: 'Licence AGPL-3.0 certifiée par l\'OSI',
    criteria: [
      'Code source 100% ouvert',
      'Licence libre validée',
      'Documentation complète',
    ],
    icon: <FileText className="h-8 w-8" />
  },
  {
    name: 'B-Corp (en projet)',
    status: 'planned',
    description: 'Certification d\'entreprise à mission sociale et environnementale',
    criteria: [
      'Impact social mesurable',
      'Gouvernance transparente',
      'Engagement environnemental',
    ],
    icon: <Award className="h-8 w-8" />
  }
]

export default function EcoCertification() {
  const obtained = certifications.filter(c => c.status === 'obtained').length
  const inProgress = certifications.filter(c => c.status === 'in-progress').length
  const planned = certifications.filter(c => c.status === 'planned').length

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'obtained':
        return (
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-semibold flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4" />
            Obtenue
          </span>
        )
      case 'in-progress':
        return (
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-semibold">
            En cours
          </span>
        )
      case 'planned':
        return (
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-full text-sm font-semibold">
            Planifiée
          </span>
        )
    }
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-blue-50 to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-nird-primary rounded-full mb-6"
          >
            <Award className="h-10 w-10 text-white" />
          </motion.div>
          <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-4">
            Certifications Éco-Responsables
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Engagements certifiés et vérifiables pour un numérique responsable
          </p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-md"
          >
            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
              {obtained}
            </div>
            <div className="text-gray-600 dark:text-gray-300">Certifications obtenues</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-md"
          >
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {inProgress}
            </div>
            <div className="text-gray-600 dark:text-gray-300">En cours</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-md"
          >
            <div className="text-4xl font-bold text-gray-600 dark:text-gray-400 mb-2">
              {planned}
            </div>
            <div className="text-gray-600 dark:text-gray-300">Planifiées</div>
          </motion.div>
        </div>

        {/* Liste des certifications */}
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 ${
                cert.status === 'obtained' 
                  ? 'border-green-500 dark:border-green-600' 
                  : cert.status === 'in-progress'
                  ? 'border-blue-500 dark:border-blue-600'
                  : 'border-gray-300 dark:border-gray-700'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg ${
                    cert.status === 'obtained'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600'
                      : cert.status === 'in-progress'
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {cert.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-nird-dark dark:text-white mb-1">
                      {cert.name}
                    </h3>
                    {getStatusBadge(cert.status)}
                  </div>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {cert.description}
              </p>

              <div className="space-y-2">
                <h4 className="font-semibold text-nird-dark dark:text-white text-sm mb-2">
                  Critères :
                </h4>
                {cert.criteria.map((criterion, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                      cert.status === 'obtained'
                        ? 'text-green-500'
                        : cert.status === 'in-progress'
                        ? 'text-blue-500'
                        : 'text-gray-400'
                    }`} />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {criterion}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Badge de certification */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-white text-center"
        >
          <Award className="h-16 w-16 mx-auto mb-4" />
          <h3 className="text-3xl font-bold mb-4">
            Application Certifiée Éco-Responsable
          </h3>
          <p className="text-xl opacity-90 mb-6">
            Cette application respecte les plus hauts standards de responsabilité sociale et environnementale
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">{obtained}</div>
              <div className="text-sm opacity-90">Certifications actives</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">98%</div>
              <div className="text-sm opacity-90">Score accessibilité</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">-42%</div>
              <div className="text-sm opacity-90">Réduction CO₂</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

