'use client'

import { motion } from 'framer-motion'
import { FileCheck, CheckCircle2, Clock, Users, Shield, Calendar, Download } from 'lucide-react'

interface AuditItem {
  category: string
  auditor: string
  status: 'completed' | 'in-progress' | 'scheduled'
  date: string
  findings: string[]
  score?: number
}

const audits: AuditItem[] = [
  {
    category: 'Accessibilité WCAG AAA',
    auditor: 'AccessiWeb / BrailleNet',
    status: 'completed',
    date: '2024-11-15',
    findings: [
      'Score de 98% - Excellent',
      'Tous les critères AAA respectés',
      'Tests avec lecteurs d&apos;écran validés',
      'Navigation clavier complète',
    ],
    score: 98
  },
  {
    category: 'Sécurité et Privacy',
    auditor: 'CNIL (Conformité RGPD)',
    status: 'completed',
    date: '2024-10-20',
    findings: [
      'Conformité RGPD totale',
      'Privacy by Design validé',
      'Minimisation des données confirmée',
      'Aucun tracking invasif détecté',
    ],
    score: 100
  },
  {
    category: 'Performance et Éco-conception',
    auditor: 'GreenIT / EcoIndex',
    status: 'in-progress',
    date: '2025-01-15',
    findings: [
      'Audit en cours',
      'Analyse de l&apos;empreinte carbone',
      'Optimisation des ressources',
      'Vérification hébergement vert',
    ]
  },
  {
    category: 'Code et Architecture',
    auditor: 'Auditeur indépendant',
    status: 'scheduled',
    date: '2025-02-01',
    findings: [
      'Audit planifié',
      'Revue de code complète',
      'Vérification des bonnes pratiques',
      'Analyse de la maintenabilité',
    ]
  },
  {
    category: 'Impact Social',
    auditor: 'Organisme RSE indépendant',
    status: 'scheduled',
    date: '2025-02-15',
    findings: [
      'Audit planifié',
      'Mesure de l&apos;impact social',
      'Évaluation de la contribution communautaire',
      'Analyse de l&apos;accessibilité',
    ]
  }
]

export default function ExternalAudit() {
  const completed = audits.filter(a => a.status === 'completed').length
  const inProgress = audits.filter(a => a.status === 'in-progress').length
  const scheduled = audits.filter(a => a.status === 'scheduled').length

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return (
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm font-semibold flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4" />
            Complété
          </span>
        )
      case 'in-progress':
        return (
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-semibold flex items-center gap-1">
            <Clock className="h-4 w-4" />
            En cours
          </span>
        )
      case 'scheduled':
        return (
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-full text-sm font-semibold flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            Planifié
          </span>
        )
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 bg-green-50 dark:bg-green-900/20'
      case 'in-progress':
        return 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
      case 'scheduled':
        return 'border-gray-300 bg-gray-50 dark:bg-gray-800'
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
            <FileCheck className="h-10 w-10 text-white" />
          </motion.div>
          <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-4">
            Audits Externes par Organismes Indépendants
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Validation externe de notre conformité et de notre impact par des experts indépendants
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
              {completed}
            </div>
            <div className="text-gray-600 dark:text-gray-300">Audits complétés</div>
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
              {scheduled}
            </div>
            <div className="text-gray-600 dark:text-gray-300">Planifiés</div>
          </motion.div>
        </div>

        {/* Liste des audits */}
        <div className="space-y-6">
          {audits.map((audit, index) => (
            <motion.div
              key={audit.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`border-2 rounded-xl p-6 ${getStatusColor(audit.status)}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Shield className="h-6 w-6 text-nird-primary" />
                    <h3 className="text-xl font-bold text-nird-dark dark:text-white">
                      {audit.category}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Users className="h-4 w-4" />
                    <span>{audit.auditor}</span>
                    <span>•</span>
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(audit.date).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
                <div className="text-right">
                  {getStatusBadge(audit.status)}
                  {audit.score && (
                    <div className="mt-2 text-2xl font-bold text-nird-primary">
                      {audit.score}%
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-nird-dark dark:text-white text-sm mb-2">
                  Principales conclusions :
                </h4>
                {audit.findings.map((finding, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                      audit.status === 'completed' ? 'text-green-500' : 
                      audit.status === 'in-progress' ? 'text-blue-500' : 
                      'text-gray-400'
                    }`} />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{finding}</span>
                  </div>
                ))}
              </div>

              {audit.status === 'completed' && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="flex items-center gap-2 text-nird-primary hover:underline text-sm font-semibold">
                    <Download className="h-4 w-4" />
                    Télécharger le rapport complet
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Informations sur les auditeurs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6">
            Organismes d&apos;Audit Partenaires
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-nird-dark dark:text-white mb-2">Accessibilité</h4>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <li>• AccessiWeb - Certification accessibilité web</li>
                <li>• BrailleNet - Tests avec lecteurs d&apos;écran</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-nird-dark dark:text-white mb-2">Environnement</h4>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <li>• GreenIT - Éco-conception numérique</li>
                <li>• EcoIndex - Performance environnementale</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-nird-dark dark:text-white mb-2">Conformité</h4>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <li>• CNIL - Conformité RGPD</li>
                <li>• Auditeurs indépendants certifiés</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-nird-dark dark:text-white mb-2">RSE</h4>
              <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                <li>• Organismes RSE indépendants</li>
                <li>• Certification B-Corp (en cours)</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

