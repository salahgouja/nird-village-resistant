'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Leaf, TrendingDown, Activity, Server, Globe, Zap } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { generateMonthlyCarbonData, recordUserInteraction } from '@/lib/metricsGenerator'

interface CarbonData {
  date: string
  total: number
  hosting: number
  cdn: number
  userDevices: number
}

export default function CarbonFootprint() {
  const [monthlyData, setMonthlyData] = useState<CarbonData[]>(generateMonthlyCarbonData())
  const [currentMonth, setCurrentMonth] = useState(monthlyData[monthlyData.length - 1])
  const [reduction, setReduction] = useState(0)
  const [pieData, setPieData] = useState([
    { name: 'Hébergement', value: 65, color: '#ef4444' },
    { name: 'CDN', value: 15, color: '#f59e0b' },
    { name: 'Appareils utilisateurs', value: 20, color: '#3b82f6' },
  ])

  useEffect(() => {
    // Enregistrer la visite
    recordUserInteraction('page_view')
    
    // Mettre à jour les données toutes les minutes
    const interval = setInterval(() => {
      const newData = generateMonthlyCarbonData()
      setMonthlyData(newData)
      setCurrentMonth(newData[newData.length - 1])
      
      // Recalculer la réduction
      const firstMonth = newData[0].total
      const lastMonth = newData[newData.length - 1].total
      const reductionPercent = ((firstMonth - lastMonth) / firstMonth) * 100
      setReduction(reductionPercent)
      
      // Mettre à jour les données du graphique circulaire
      if (lastMonth > 0) {
        const hostingPercent = Math.round((newData[newData.length - 1].hosting / lastMonth) * 100)
        const cdnPercent = Math.round((newData[newData.length - 1].cdn / lastMonth) * 100)
        const userDevicesPercent = 100 - hostingPercent - cdnPercent
        
        setPieData([
          { name: 'Hébergement', value: hostingPercent, color: '#ef4444' },
          { name: 'CDN', value: cdnPercent, color: '#f59e0b' },
          { name: 'Appareils utilisateurs', value: userDevicesPercent, color: '#3b82f6' },
        ])
      }
    }, 60000) // Mise à jour toutes les minutes

    // Calcul initial
    const firstMonth = monthlyData[0].total
    const lastMonth = monthlyData[monthlyData.length - 1].total
    const reductionPercent = ((firstMonth - lastMonth) / firstMonth) * 100
    setReduction(reductionPercent)

    return () => clearInterval(interval)
  }, [])

  const annualProjection = currentMonth.total * 12
  const treesEquivalent = (annualProjection / 21.77).toFixed(1) // 1 arbre = 21.77 kg CO2/an

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Leaf className="h-12 w-12 text-green-600" />
          </div>
          <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-4">
            Mesure de l&apos;Empreinte Carbone
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Suivi précis et optimisation continue de notre impact environnemental
          </p>
        </div>

        {/* Métriques principales */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Activity className="h-8 w-8 text-green-600" />
              <TrendingDown className="h-6 w-6 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-nird-dark dark:text-white mb-2">
              {currentMonth.total.toFixed(1)} kg CO₂
            </div>
            <p className="text-gray-600 dark:text-gray-300">Ce mois</p>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-green-600 font-semibold">
                ↓ {reduction.toFixed(1)}% depuis le début
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Globe className="h-8 w-8 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-nird-dark dark:text-white mb-2">
              {annualProjection.toFixed(1)} kg CO₂
            </div>
            <p className="text-gray-600 dark:text-gray-300">Projection annuelle</p>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Basé sur les 6 derniers mois
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Leaf className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-nird-dark dark:text-white mb-2">
              {treesEquivalent}
            </div>
            <p className="text-gray-600 dark:text-gray-300">Arbres équivalents</p>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Pour compenser l&apos;impact annuel
              </p>
            </div>
          </motion.div>
        </div>

        {/* Graphique d'évolution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg mb-8"
        >
          <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6">
            Évolution de l&apos;Empreinte Carbone
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                formatter={(value: number) => `${value.toFixed(1)} kg CO₂`}
                contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
              />
              <Area 
                type="monotone" 
                dataKey="total" 
                stroke="#10b981" 
                fillOpacity={1} 
                fill="url(#colorTotal)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Répartition par source */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6">
              Répartition par Source
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-6 space-y-3">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-4 h-4 rounded" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
                  </div>
                  <span className="font-semibold text-nird-dark dark:text-white">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Actions d'optimisation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6 flex items-center gap-2">
              <Zap className="h-6 w-6 text-yellow-500" />
              Optimisations en Cours
            </h3>
            <div className="space-y-4">
              <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2">
                  ✓ Hébergement vert
                </h4>
                <p className="text-sm text-green-700 dark:text-green-400">
                  Migration vers datacenter 100% renouvelable
                </p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                  ✓ Optimisation du code
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-400">
                  Réduction de 30% de la taille des bundles
                </p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-800 dark:text-purple-300 mb-2">
                  ✓ CDN écologique
                </h4>
                <p className="text-sm text-purple-700 dark:text-purple-400">
                  Utilisation d&apos;un CDN alimenté en énergie verte
                </p>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-2">
                  ⏳ Mode sombre par défaut
                </h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-400">
                  Réduction de 15% de la consommation d&apos;énergie des écrans
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

