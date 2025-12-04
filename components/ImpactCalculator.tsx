'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator, TrendingDown, Leaf, Euro } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface ImpactData {
    machines: number
    users: number
    currentOS: string
    licenses: number
}

export default function ImpactCalculator() {
    const [data, setData] = useState<ImpactData>({
        machines: 50,
        users: 200,
        currentOS: 'Windows',
        licenses: 50
    })

    const calculateImpact = () => {
        const licenseCost = data.licenses * 150 // € par an par licence Windows
        const hardwareRenewal = data.machines * 600 // Coût moyen renouvellement
        const energyCost = data.machines * 50 // € par an en électricité
        const carbonFootprint = data.machines * 200 // kg CO2/an par machine

        const savings = {
            licenses: licenseCost * 0.7, // 70% d'économie avec Linux
            hardware: hardwareRenewal * 0.6, // 60% d'économie en prolongeant la vie
            energy: energyCost * 0.3, // 30% d'économie énergétique
            carbon: carbonFootprint * 0.5 // 50% de réduction carbone
        }

        return {
            current: {
                licenses: licenseCost,
                hardware: hardwareRenewal,
                energy: energyCost,
                carbon: carbonFootprint
            },
            withNIRD: {
                licenses: licenseCost - savings.licenses,
                hardware: hardwareRenewal - savings.hardware,
                energy: energyCost - savings.energy,
                carbon: carbonFootprint - savings.carbon
            },
            savings
        }
    }

    const impact = calculateImpact()
    const totalSavings = Object.values(impact.savings).reduce((a, b) => a + b, 0)

    const chartData = [
        {
            name: 'Licences',
            Actuel: impact.current.licenses,
            'Avec NIRD': impact.withNIRD.licenses,
        },
        {
            name: 'Matériel',
            Actuel: impact.current.hardware,
            'Avec NIRD': impact.withNIRD.hardware,
        },
        {
            name: 'Énergie',
            Actuel: impact.current.energy,
            'Avec NIRD': impact.withNIRD.energy,
        },
    ]

    return (
        <section id="impact" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <Calculator className="h-12 w-12 text-nird-primary mx-auto mb-4" />
                    <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-4">
                        Calculez Votre Impact
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300">
                        Découvrez les économies et l&apos;impact environnemental de votre transition NIRD
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {/* Inputs */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
                    >
                        <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6">
                            Votre Situation
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Nombre de machines
                                </label>
                                <input
                                    type="number"
                                    value={data.machines}
                                    onChange={(e) => setData({ ...data, machines: parseInt(e.target.value) || 0 })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-nird-primary focus:border-transparent"
                                    min="1"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Nombre d&apos;utilisateurs
                                </label>
                                <input
                                    type="number"
                                    value={data.users}
                                    onChange={(e) => setData({ ...data, users: parseInt(e.target.value) || 0 })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-nird-primary focus:border-transparent"
                                    min="1"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Licences propriétaires
                                </label>
                                <input
                                    type="number"
                                    value={data.licenses}
                                    onChange={(e) => setData({ ...data, licenses: parseInt(e.target.value) || 0 })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-nird-primary focus:border-transparent"
                                    min="0"
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Results */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
                    >
                        <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6">
                            Économies Potentielles
                        </h3>

                        <div className="space-y-4">
                            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded-lg">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Euro className="h-5 w-5 text-green-600" />
                                        <span className="font-semibold text-gray-700 dark:text-gray-300">Économies annuelles</span>
                                    </div>
                                    <span className="text-2xl font-bold text-green-600">
                                        {Math.round(totalSavings).toLocaleString()} €
                                    </span>
                                </div>
                            </div>

                            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-lg">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Leaf className="h-5 w-5 text-blue-600" />
                                        <span className="font-semibold text-gray-700 dark:text-gray-300">Réduction CO₂</span>
                                    </div>
                                    <span className="text-2xl font-bold text-blue-600">
                                        {Math.round(impact.savings.carbon).toLocaleString()} kg/an
                                    </span>
                                </div>
                            </div>

                            <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded-lg">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <TrendingDown className="h-5 w-5 text-purple-600" />
                                        <span className="font-semibold text-gray-700 dark:text-gray-300">Réduction matériel</span>
                                    </div>
                                    <span className="text-2xl font-bold text-purple-600">
                                        {Math.round(impact.savings.hardware).toLocaleString()} €
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
                >
                    <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-6 text-center">
                        Comparaison des Coûts (€/an)
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(value) => `${Math.round(Number(value)).toLocaleString()} €`} />
                            <Bar dataKey="Actuel" fill="#ef4444" />
                            <Bar dataKey="Avec NIRD" fill="#10b981" />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>
        </section>
    )
}

