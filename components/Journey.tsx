'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Computer, 
  Recycle, 
  Lock, 
  Users, 
  Leaf, 
  CheckCircle2,
  ArrowRight,
  ArrowLeft 
} from 'lucide-react'

interface Step {
  id: number
  title: string
  icon: React.ReactNode
  description: string
  challenges: string[]
  solutions: string[]
  impact: string
}

const steps: Step[] = [
  {
    id: 0,
    title: 'Diagnostic de dépendance',
    icon: <Computer className="h-8 w-8" />,
    description: 'Identifiez vos dépendances aux Big Tech et comprenez leur impact',
    challenges: [
      'Matériel rendu obsolète alors qu\'il fonctionne encore',
      'Licences coûteuses et abonnements indispensables',
      'Stockage de données hors UE',
      'Écosystèmes fermés et verrouillés'
    ],
    solutions: [
      'Audit de votre parc informatique',
      'Identification des logiciels propriétaires',
      'Évaluation des coûts cachés',
      'Cartographie des données sensibles'
    ],
    impact: 'Réduction de 30-50% des coûts de licences'
  },
  {
    id: 1,
    title: 'Réemploi et reconditionnement',
    icon: <Recycle className="h-8 w-8" />,
    description: 'Donnez une seconde vie à votre matériel avec Linux',
    challenges: [
      'Windows 10 en fin de support',
      'Matériel considéré comme obsolète',
      'Pression pour renouveler le parc',
      'Déchets électroniques croissants'
    ],
    solutions: [
      'Installation de Linux (Ubuntu, Debian)',
      'Reconditionnement des machines existantes',
      'Formation des équipes',
      'Extension de la durée de vie du matériel'
    ],
    impact: 'Économie de 60-80% sur le renouvellement matériel'
  },
  {
    id: 2,
    title: 'Souveraineté numérique',
    icon: <Lock className="h-8 w-8" />,
    description: 'Reprenez le contrôle de vos données et de votre infrastructure',
    challenges: [
      'Données hébergées hors UE',
      'Dépendance aux services cloud étrangers',
      'Risques de sécurité et de conformité',
      'Manque de transparence'
    ],
    solutions: [
      'Hébergement souverain en France/UE',
      'Solutions open-source auto-hébergées',
      'Chiffrement des données sensibles',
      'Audit de sécurité régulier'
    ],
    impact: 'Conformité RGPD et protection des données'
  },
  {
    id: 3,
    title: 'Communauté et mutualisation',
    icon: <Users className="h-8 w-8" />,
    description: 'Rejoignez la communauté NIRD et partagez vos expériences',
    challenges: [
      'Isolement des établissements',
      'Manque de ressources partagées',
      'Réinvention de la roue',
      'Difficultés de formation'
    ],
    solutions: [
      'Forge des communs numériques éducatifs',
      'Partage de solutions et retours d\'expérience',
      'Formation collaborative',
      'Réseau d\'entraide entre établissements'
    ],
    impact: 'Accélération de la transition grâce au partage'
  },
  {
    id: 4,
    title: 'Sobriété numérique',
    icon: <Leaf className="h-8 w-8" />,
    description: 'Réduisez l\'empreinte environnementale de votre numérique',
    challenges: [
      'Consommation énergétique élevée',
      'Renouvellement fréquent du matériel',
      'Stockage de données inutiles',
      'Manque de sensibilisation'
    ],
    solutions: [
      'Optimisation des ressources serveur',
      'Politique de sobriété numérique',
      'Sensibilisation des élèves et équipes',
      'Mesure de l\'empreinte carbone'
    ],
    impact: 'Réduction de 40-60% de l\'empreinte carbone numérique'
  }
]

export default function Journey({ currentStep, setCurrentStep }: { 
  currentStep: number
  setCurrentStep: (step: number) => void 
}) {
  const step = steps[currentStep]

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <section id="journey" className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-nird-dark dark:text-white mb-12">
          Votre Parcours vers l&apos;Autonomie Numérique
        </h2>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {steps.map((s, index) => (
              <div
                key={s.id}
                className={`flex-1 ${index < steps.length - 1 ? 'mr-2' : ''}`}
              >
                  <div
                    className={`h-2 rounded-full ${
                      index <= currentStep
                        ? 'bg-nird-primary'
                        : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                  />
                  <div className="text-center mt-2">
                    <div
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${
                        index <= currentStep
                          ? 'bg-nird-primary text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                      }`}
                    >
                    {index < currentStep ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      index + 1
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 shadow-lg"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-nird-primary text-white p-4 rounded-xl">
                {step.icon}
              </div>
              <div>
                <h3 className="text-3xl font-bold text-nird-dark dark:text-white">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mt-2">{step.description}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-lg">
                <h4 className="font-semibold text-red-800 dark:text-red-300 mb-3">
                  Défis à surmonter
                </h4>
                <ul className="space-y-2">
                  {step.challenges.map((challenge, idx) => (
                    <li key={idx} className="text-red-700 dark:text-red-300 flex items-start gap-2">
                      <span className="text-red-500">•</span>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 dark:text-green-300 mb-3">
                  Solutions NIRD
                </h4>
                <ul className="space-y-2">
                  {step.solutions.map((solution, idx) => (
                    <li key={idx} className="text-green-700 dark:text-green-300 flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-nird-primary/10 dark:bg-nird-primary/20 border border-nird-primary rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2">
                <Leaf className="h-5 w-5 text-nird-secondary" />
                <span className="font-semibold text-nird-dark dark:text-white">
                  Impact attendu : {step.impact}
                </span>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  currentStep === 0
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                    : 'bg-nird-primary text-white hover:bg-nird-primary/90'
                }`}
              >
                <ArrowLeft className="h-5 w-5" />
                Précédent
              </button>

              <span className="text-gray-600 dark:text-gray-400">
                Étape {currentStep + 1} sur {steps.length}
              </span>

              <button
                onClick={nextStep}
                disabled={currentStep === steps.length - 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  currentStep === steps.length - 1
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                    : 'bg-nird-secondary text-white hover:bg-nird-secondary/90'
                }`}
              >
                Suivant
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

