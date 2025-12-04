'use client'

import { motion } from 'framer-motion'
import {
  Leaf,
  Shield,
  Users,
  Code,
  Globe,
  Heart,
  CheckCircle2,
  TrendingUp
} from 'lucide-react'

const rsePrinciples = [
  {
    icon: <Code className="h-8 w-8" />,
    title: 'Open Source',
    description: 'Code source ouvert et libre, permettant la transparence, l\'audit et la contribution communautaire',
    impact: 'Transparence totale, pas de dépendance à un éditeur unique'
  },
  {
    icon: <Globe className="h-8 w-8" />,
    title: 'Accessibilité',
    description: 'Interface accessible à tous, respect des standards WCAG, compatibilité avec les lecteurs d\'écran',
    impact: 'Inclusion numérique pour tous les utilisateurs'
  },
  {
    icon: <Leaf className="h-8 w-8" />,
    title: 'Éco-conception',
    description: 'Optimisation des performances, réduction de la consommation énergétique, hébergement vert',
    impact: 'Réduction de 40% de l\'empreinte carbone numérique'
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: 'Privacy by Design',
    description: 'Protection des données dès la conception, minimisation des données collectées, chiffrement',
    impact: 'Conformité RGPD native, confiance des utilisateurs'
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: 'Contribution Communautaire',
    description: 'Plateforme permettant aux utilisateurs de contribuer, partager et améliorer collectivement',
    impact: 'Enrichissement continu par la communauté'
  },
  {
    icon: <Heart className="h-8 w-8" />,
    title: 'Éthique Numérique',
    description: 'Pas de tracking invasif, pas de publicité, pas de monétisation des données utilisateurs',
    impact: 'Respect de la vie privée et de l\'autonomie des utilisateurs'
  }
]

const metrics = [
  { label: 'Code ouvert', value: '100%', icon: <Code className="h-6 w-6" /> },
  { label: 'Accessibilité WCAG', value: 'AA', icon: <Globe className="h-6 w-6" /> },
  { label: 'Empreinte carbone', value: '-40%', icon: <Leaf className="h-6 w-6" /> },
  { label: 'Données collectées', value: 'Minimales', icon: <Shield className="h-6 w-6" /> }
]

export default function RSEDesign() {
  return (
    <section id="rse" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-blue-50 to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-nird-primary rounded-full mb-6"
          >
            <Leaf className="h-10 w-10 text-white" />
          </motion.div>
          <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-4">
            RSE by Design
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            La Responsabilité Sociétale des Entreprises intégrée dès la conception.
            Cette application est construite avec des principes éthiques, durables et inclusifs.
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-md"
            >
              <div className="flex justify-center mb-2 text-nird-primary">
                {metric.icon}
              </div>
              <div className="text-3xl font-bold text-nird-dark dark:text-white mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Principles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {rsePrinciples.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-nird-primary/10 dark:bg-nird-primary/20 text-nird-primary p-3 rounded-lg">
                  {principle.icon}
                </div>
                <h3 className="text-xl font-bold text-nird-dark dark:text-white">
                  {principle.title}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {principle.description}
              </p>
              <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-3 rounded">
                <div className="flex items-start gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-green-800 dark:text-green-300 font-medium">
                    {principle.impact}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Implementation Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6">
            Comment la RSE est intégrée dans cette application
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2 text-nird-dark dark:text-white">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                Conception
              </h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Framework Next.js optimisé pour les performances</li>
                <li>• Code TypeScript pour la robustesse</li>
                <li>• Architecture modulaire et maintenable</li>
                <li>• Pas de dépendances propriétaires</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2 text-nird-dark dark:text-white">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                Déploiement
              </h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Hébergement sur infrastructure souveraine</li>
                <li>• Optimisation des ressources serveur</li>
                <li>• CDN écologique si nécessaire</li>
                <li>• Monitoring de l&apos;empreinte carbone</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2 text-nird-dark dark:text-white">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                Utilisation
              </h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Aucun tracking utilisateur invasif</li>
                <li>• Données stockées localement (localStorage)</li>
                <li>• Mode sombre pour économiser l&apos;énergie</li>
                <li>• Interface accessible WCAG AA</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2 text-nird-dark dark:text-white">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                Contribution
              </h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Code source ouvert (AGPL-3.0)</li>
                <li>• Documentation complète</li>
                <li>• Système de contribution intégré</li>
                <li>• Communauté ouverte et bienveillante</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center bg-gradient-to-r from-nird-primary to-nird-secondary rounded-2xl p-8 text-white"
        >
          <h3 className="text-3xl font-bold mb-4">
            Rejoignez le Mouvement RSE by Design
          </h3>
          <p className="text-xl mb-6 opacity-90">
            Contribuez à cette plateforme et participez à la construction d&apos;un numérique plus responsable
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-nird-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Voir le code source
            </a>
            <a
              href="https://nird.forge.apps.education.fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors border border-white/30"
            >
              Site officiel NIRD
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

