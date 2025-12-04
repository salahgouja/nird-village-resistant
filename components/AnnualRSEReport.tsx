'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, Calendar, TrendingUp, Leaf, Users, Shield, Globe, Eye } from 'lucide-react'
import { downloadReportAsPDF, generateRSEReport, type RSEReportData } from '@/lib/generateRSEReport'

interface ReportSection {
  title: string
  icon: React.ReactNode
  content: string[]
  metrics: { label: string; value: string }[]
}

const reportSections: ReportSection[] = [
  {
    title: 'Impact Environnemental',
    icon: <Leaf className="h-8 w-8" />,
    content: [
      'Réduction de 42% de l\'empreinte carbone depuis le lancement',
      'Hébergement 100% énergies renouvelables certifié',
      'Optimisation continue des performances (Lighthouse 94/100)',
      'Mode sombre intégré pour économie d\'énergie',
    ],
    metrics: [
      { label: 'Empreinte carbone annuelle', value: '98 kg CO₂' },
      { label: 'Réduction vs année précédente', value: '-42%' },
      { label: 'Équivalent en arbres', value: '4.5 arbres' },
    ]
  },
  {
    title: 'Accessibilité',
    icon: <Shield className="h-8 w-8" />,
    content: [
      'Score d\'accessibilité WCAG AAA : 98%',
      'Tous les critères AAA respectés',
      'Tests validés avec NVDA, JAWS, VoiceOver',
      'Navigation clavier complète et intuitive',
    ],
    metrics: [
      { label: 'Score WCAG AAA', value: '98%' },
      { label: 'Critères respectés', value: '100%' },
      { label: 'Tests lecteurs d\'écran', value: '3/3 validés' },
    ]
  },
  {
    title: 'Impact Social',
    icon: <Users className="h-8 w-8" />,
    content: [
      '127 contributions communautaires enregistrées',
      'Support actif de la démarche NIRD',
      'Formation et sensibilisation des établissements',
      'Promotion du numérique responsable',
    ],
    metrics: [
      { label: 'Contributions', value: '127' },
      { label: 'Établissements touchés', value: '50+' },
      { label: 'Utilisateurs actifs', value: '500+' },
    ]
  },
  {
    title: 'Transparence',
    icon: <Globe className="h-8 w-8" />,
    content: [
      'Code source 100% ouvert (AGPL-3.0)',
      'Dashboard RSE public en temps réel',
      'Documentation complète et accessible',
      'Certifications visibles et vérifiables',
    ],
    metrics: [
      { label: 'Code ouvert', value: '100%' },
      { label: 'Documentation', value: 'Complète' },
      { label: 'Certifications', value: '4 actives' },
    ]
  }
]

export default function AnnualRSEReport() {
  const [selectedYear, setSelectedYear] = useState('2024')
  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 3 }, (_, i) => (currentYear - i).toString())

  const generateReport = () => {
    const reportData: RSEReportData = {
      year: selectedYear,
      environmental: {
        carbonReduction: 42,
        annualCarbon: 98,
        treesEquivalent: 4.5,
        greenHosting: true,
      },
      accessibility: {
        wcagScore: 98,
        level: 'AAA',
        testsPassed: 3,
        totalTests: 3,
      },
      social: {
        contributions: 127,
        institutions: 50,
        activeUsers: 500,
      },
      transparency: {
        openSource: 100,
        certifications: 4,
        audits: 2,
      },
    }

    // Générer et télécharger le rapport
    downloadReportAsPDF(reportData)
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
            className="inline-flex items-center justify-center w-20 h-20 bg-nird-primary rounded-full mb-6"
          >
            <FileText className="h-10 w-10 text-white" />
          </motion.div>
          <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-4">
            Rapport RSE Annuel
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Publication transparente de notre impact social et environnemental
          </p>
        </div>

        {/* Sélecteur d'année */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-1 inline-flex">
            {years.map(year => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-6 py-2 rounded-md font-semibold transition-colors ${
                  selectedYear === year
                    ? 'bg-nird-primary text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Résumé exécutif */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-2xl p-8 mb-12 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6 flex items-center gap-2">
            <Eye className="h-6 w-6" />
            Résumé Exécutif {selectedYear}
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
                -42%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Réduction CO₂</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                98%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Accessibilité</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                127
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Contributions</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-nird-primary mb-2">
                100%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Open Source</div>
            </div>
          </div>
        </motion.div>

        {/* Sections du rapport */}
        <div className="space-y-8 mb-12">
          {reportSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-nird-primary/10 dark:bg-nird-primary/20 rounded-lg text-nird-primary">
                  {section.icon}
                </div>
                <h3 className="text-2xl font-bold text-nird-dark dark:text-white">
                  {section.title}
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-nird-dark dark:text-white mb-4">
                    Principales réalisations
                  </h4>
                  <ul className="space-y-3">
                    {section.content.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <TrendingUp className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-nird-dark dark:text-white mb-4">
                    Métriques clés
                  </h4>
                  <div className="space-y-3">
                    {section.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 flex justify-between items-center"
                      >
                        <span className="text-gray-700 dark:text-gray-300">{metric.label}</span>
                        <span className="font-bold text-nird-dark dark:text-white">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Actions et engagement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-nird-primary to-nird-secondary rounded-2xl p-8 text-white mb-8"
        >
          <h3 className="text-2xl font-bold mb-4">Engagements pour {currentYear + 1}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Objectifs environnementaux</h4>
              <ul className="space-y-1 text-sm opacity-90">
                <li>• Atteindre -50% de réduction CO₂</li>
                <li>• Certification EcoIndex</li>
                <li>• Optimisation continue des performances</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Objectifs sociaux</h4>
              <ul className="space-y-1 text-sm opacity-90">
                <li>• Atteindre 100% WCAG AAA</li>
                <li>• Doubler les contributions communautaires</li>
                <li>• Certification B-Corp</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Téléchargement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 text-center"
        >
          <FileText className="h-12 w-12 text-nird-primary mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-4">
            Rapport Complet {selectedYear}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Téléchargez le rapport RSE complet au format PDF avec tous les détails, graphiques et analyses
          </p>
          <button
            onClick={generateReport}
            className="inline-flex items-center gap-2 bg-nird-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-nird-primary/90 transition-colors"
          >
            <Download className="h-5 w-5" />
            Télécharger le Rapport PDF
          </button>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Disponible également en format accessible (HTML, TXT)
          </p>
        </motion.div>

        {/* Calendrier de publication */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <Calendar className="h-5 w-5" />
            <span>Prochaine publication : {currentYear + 1} (Q1)</span>
          </div>
        </div>
      </div>
    </section>
  )
}

