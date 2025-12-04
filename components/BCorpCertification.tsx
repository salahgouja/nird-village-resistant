'use client'

import { motion } from 'framer-motion'
import { Award, CheckCircle2, Clock, FileText, Users, Leaf, Target, TrendingUp } from 'lucide-react'

interface BCorpRequirement {
  category: string
  status: 'completed' | 'in-progress' | 'planned'
  progress: number
  description: string
  items: string[]
}

const bcorpRequirements: BCorpRequirement[] = [
  {
    category: 'Impact Social',
    status: 'completed',
    progress: 100,
    description: 'Mesure et amélioration de l\'impact social de l\'application',
    items: [
      'Accessibilité WCAG AAA (98%)',
      'Contribution communautaire active',
      'Documentation complète et ouverte',
      'Formation et sensibilisation',
    ]
  },
  {
    category: 'Impact Environnemental',
    status: 'completed',
    progress: 100,
    description: 'Réduction de l\'empreinte environnementale',
    items: [
      'Réduction CO₂ de 42%',
      'Hébergement vert certifié',
      'Optimisation des performances',
      'Mode sombre pour économie d\'énergie',
    ]
  },
  {
    category: 'Gouvernance',
    status: 'in-progress',
    progress: 75,
    description: 'Transparence et éthique dans la gouvernance',
    items: [
      'Code source ouvert (AGPL-3.0)',
      'Documentation RSE complète',
      'Rapports d\'impact réguliers',
      'Audit externe en cours',
    ]
  },
  {
    category: 'Transparence',
    status: 'in-progress',
    progress: 90,
    description: 'Transparence totale sur les pratiques',
    items: [
      'Dashboard RSE public',
      'Métriques en temps réel',
      'Certifications visibles',
      'Rapport annuel à publier',
    ]
  },
  {
    category: 'Mission Sociale',
    status: 'completed',
    progress: 100,
    description: 'Mission claire et impact mesurable',
    items: [
      'Promotion du numérique responsable',
      'Sensibilisation aux enjeux NIRD',
      'Contribution à l\'autonomie numérique',
      'Support de la communauté éducative',
    ]
  }
]

export default function BCorpCertification() {
  const overallProgress = Math.round(
    bcorpRequirements.reduce((acc, req) => acc + req.progress, 0) / bcorpRequirements.length
  )

  const completed = bcorpRequirements.filter(r => r.status === 'completed').length
  const inProgress = bcorpRequirements.filter(r => r.status === 'in-progress').length

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-6 w-6 text-green-500" />
      case 'in-progress':
        return <Clock className="h-6 w-6 text-blue-500" />
      default:
        return <Target className="h-6 w-6 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 bg-green-50 dark:bg-green-900/20'
      case 'in-progress':
        return 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
      default:
        return 'border-gray-300 bg-gray-50 dark:bg-gray-800'
    }
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-full mb-6"
          >
            <Award className="h-10 w-10 text-white" />
          </motion.div>
          <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-4">
            Certification B-Corp en Préparation
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Processus de certification d&apos;entreprise à mission sociale et environnementale
          </p>
        </div>

        {/* Progression globale */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-2xl p-8 mb-12 shadow-lg"
        >
          <div className="flex items-center justify-between flex-wrap gap-6 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-2">
                Progression vers la Certification B-Corp
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {completed} catégories complétées, {inProgress} en cours
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-nird-primary mb-2">
                {overallProgress}%
              </div>
              <div className="text-gray-600 dark:text-gray-400">Complété</div>
            </div>
          </div>

          {/* Barre de progression */}
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-4">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${overallProgress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="bg-gradient-to-r from-blue-500 to-green-500 h-4 rounded-full"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
                {completed}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Complétées</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                {inProgress}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">En cours</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-600 dark:text-gray-400 mb-1">
                {bcorpRequirements.length - completed - inProgress}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Planifiées</div>
            </div>
          </div>
        </motion.div>

        {/* Exigences par catégorie */}
        <div className="space-y-6 mb-12">
          {bcorpRequirements.map((requirement, index) => (
            <motion.div
              key={requirement.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`border-2 rounded-xl p-6 ${getStatusColor(requirement.status)}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  {getStatusIcon(requirement.status)}
                  <div>
                    <h3 className="text-xl font-bold text-nird-dark dark:text-white">
                      {requirement.category}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {requirement.description}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-nird-dark dark:text-white mb-1">
                    {requirement.progress}%
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {requirement.status === 'completed' ? 'Complété' : 
                     requirement.status === 'in-progress' ? 'En cours' : 'Planifié'}
                  </div>
                </div>
              </div>

              {/* Barre de progression */}
              <div className="w-full bg-white/50 dark:bg-gray-800/50 rounded-full h-2 mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${requirement.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className={`h-2 rounded-full ${
                    requirement.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                  }`}
                />
              </div>

              {/* Items */}
              <div className="grid md:grid-cols-2 gap-3">
                {requirement.items.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                      requirement.status === 'completed' ? 'text-green-500' : 
                      requirement.status === 'in-progress' ? 'text-blue-500' : 
                      'text-gray-400'
                    }`} />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Prochaines étapes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="h-6 w-6" />
            Prochaines Étapes
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">1. Finalisation de l&apos;audit externe</h4>
              <p className="text-sm opacity-90">Validation par un organisme indépendant</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">2. Publication du rapport RSE annuel</h4>
              <p className="text-sm opacity-90">Documentation complète de l&apos;impact</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">3. Soumission du dossier B-Corp</h4>
              <p className="text-sm opacity-90">Envoi à B Lab pour évaluation</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold mb-2">4. Certification finale</h4>
              <p className="text-sm opacity-90">Objectif : Q2 2025</p>
            </div>
          </div>
        </motion.div>

        {/* Informations B-Corp */}
        <div className="mt-8 text-center">
          <a
            href="https://www.bcorporation.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-nird-primary hover:underline"
          >
            <Award className="h-5 w-5" />
            En savoir plus sur la certification B-Corp
          </a>
        </div>
      </div>
    </section>
  )
}

