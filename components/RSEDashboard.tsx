'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Shield, 
  Leaf, 
  Users, 
  Code, 
  Globe,
  CheckCircle2,
  AlertCircle,
  Activity,
  Zap
} from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { generateDynamicMetrics, generateWeeklyData, recordUserInteraction } from '@/lib/metricsGenerator'

interface Metric {
  id: string
  name: string
  value: number
  target: number
  unit: string
  icon: React.ReactNode
  trend: 'up' | 'down' | 'stable'
  status: 'excellent' | 'good' | 'warning' | 'critical'
}

export default function RSEDashboard() {
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)
  const [mounted, setMounted] = useState(false)
  const [dynamicMetrics, setDynamicMetrics] = useState(generateDynamicMetrics())
  const [weeklyData, setWeeklyData] = useState(generateWeeklyData())

  useEffect(() => {
    setMounted(true)
    setLastUpdate(new Date())
    
    // Enregistrer la visite de la page
    recordUserInteraction('page_view')
    
    // Mise à jour des métriques toutes les 30 secondes
    const updateInterval = setInterval(() => {
      setDynamicMetrics(generateDynamicMetrics())
      setWeeklyData(generateWeeklyData())
      setLastUpdate(new Date())
    }, 30000) // Mise à jour toutes les 30 secondes
    
    // Mise à jour de l'horloge toutes les minutes
    const clockInterval = setInterval(() => {
      setLastUpdate(new Date())
    }, 60000)

    return () => {
      clearInterval(updateInterval)
      clearInterval(clockInterval)
    }
  }, [])

  // Générer les métriques avec les valeurs dynamiques
  const metrics: Metric[] = [
    {
      id: 'accessibility',
      name: 'Accessibilité WCAG',
      value: Math.round(dynamicMetrics.accessibility * 10) / 10,
      target: 100,
      unit: '%',
      icon: <Shield className="h-6 w-6" />,
      trend: dynamicMetrics.accessibility >= 98 ? 'up' : 'stable',
      status: dynamicMetrics.accessibility >= 95 ? 'excellent' : dynamicMetrics.accessibility >= 90 ? 'good' : 'warning'
    },
    {
      id: 'carbon',
      name: 'Réduction CO₂',
      value: Math.round(dynamicMetrics.carbon * 10) / 10,
      target: 40,
      unit: '%',
      icon: <Leaf className="h-6 w-6" />,
      trend: dynamicMetrics.carbon >= 40 ? 'up' : 'stable',
      status: dynamicMetrics.carbon >= 40 ? 'excellent' : dynamicMetrics.carbon >= 35 ? 'good' : 'warning'
    },
    {
      id: 'performance',
      name: 'Performance Lighthouse',
      value: Math.round(dynamicMetrics.performance * 10) / 10,
      target: 90,
      unit: '/100',
      icon: <Zap className="h-6 w-6" />,
      trend: dynamicMetrics.performance >= 94 ? 'up' : 'stable',
      status: dynamicMetrics.performance >= 90 ? 'excellent' : dynamicMetrics.performance >= 80 ? 'good' : 'warning'
    },
    {
      id: 'opensource',
      name: 'Code Open Source',
      value: dynamicMetrics.opensource,
      target: 100,
      unit: '%',
      icon: <Code className="h-6 w-6" />,
      trend: 'stable',
      status: 'excellent'
    },
    {
      id: 'community',
      name: 'Contributions Communauté',
      value: dynamicMetrics.community,
      target: 100,
      unit: '',
      icon: <Users className="h-6 w-6" />,
      trend: dynamicMetrics.community >= 120 ? 'up' : 'stable',
      status: dynamicMetrics.community >= 100 ? 'excellent' : 'good'
    },
    {
      id: 'uptime',
      name: 'Uptime Service',
      value: Math.round(dynamicMetrics.uptime * 10) / 10,
      target: 99.5,
      unit: '%',
      icon: <Activity className="h-6 w-6" />,
      trend: dynamicMetrics.uptime >= 99.5 ? 'up' : 'stable',
      status: dynamicMetrics.uptime >= 99.5 ? 'excellent' : dynamicMetrics.uptime >= 99 ? 'good' : 'warning'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'bg-green-500'
      case 'good':
        return 'bg-blue-500'
      case 'warning':
        return 'bg-yellow-500'
      case 'critical':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
      default:
        return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  const overallScore = Math.round(
    metrics.reduce((acc, m) => acc + (m.value / m.target) * 100, 0) / metrics.length
  )

  return (
    <section id="dashboard" className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-2">
              Dashboard RSE en Temps Réel
            </h2>
            <p className="text-gray-600 dark:text-gray-300" suppressHydrationWarning>
              {mounted && lastUpdate 
                ? `Dernière mise à jour : ${lastUpdate.toLocaleTimeString('fr-FR')}`
                : 'Chargement...'}
            </p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold text-nird-primary mb-2">
              {overallScore}%
            </div>
            <p className="text-gray-600 dark:text-gray-300">Score global RSE</p>
          </div>
        </div>

        {/* Métriques principales */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-nird-primary/10 dark:bg-nird-primary/20 rounded-lg text-nird-primary">
                  {metric.icon}
                </div>
                {getTrendIcon(metric.trend)}
              </div>
              
              <h3 className="text-lg font-semibold text-nird-dark dark:text-white mb-2">
                {metric.name}
              </h3>
              
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-bold text-nird-dark dark:text-white">
                  {metric.value}
                </span>
                <span className="text-gray-600 dark:text-gray-400">{metric.unit}</span>
              </div>

              {/* Barre de progression */}
              <div className="mb-2">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">Objectif: {metric.target}{metric.unit}</span>
                  <span className={`font-semibold ${
                    metric.value >= metric.target ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {metric.value >= metric.target ? '✓ Atteint' : 'En cours'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min((metric.value / metric.target) * 100, 100)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-2 rounded-full ${getStatusColor(metric.status)}`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Graphique d'évolution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 shadow-lg mb-8"
        >
          <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6">
            Évolution Hebdomadaire
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: 'none', 
                  borderRadius: '8px' 
                }}
              />
              <Line 
                type="monotone" 
                dataKey="accessibility" 
                stroke="#2563eb" 
                strokeWidth={2}
                name="Accessibilité"
              />
              <Line 
                type="monotone" 
                dataKey="carbon" 
                stroke="#10b981" 
                strokeWidth={2}
                name="Réduction CO₂"
              />
              <Line 
                type="monotone" 
                dataKey="performance" 
                stroke="#f59e0b" 
                strokeWidth={2}
                name="Performance"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Actions recommandées */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6 flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
            Prochaines Actions
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2">
                ✓ Audit accessibilité trimestriel
              </h4>
              <p className="text-sm text-green-700 dark:text-green-400">
                Prochain audit prévu dans 2 semaines
              </p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                ⏳ Migration CDN écologique
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                Réduction supplémentaire de 5% prévue
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-800 dark:text-purple-300 mb-2">
                ⏳ Optimisation images
              </h4>
              <p className="text-sm text-purple-700 dark:text-purple-400">
                Passage au format WebP pour toutes les images
              </p>
            </div>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-2">
                ⏳ Certification éco-responsable
              </h4>
              <p className="text-sm text-yellow-700 dark:text-yellow-400">
                Dossier en cours de préparation
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

