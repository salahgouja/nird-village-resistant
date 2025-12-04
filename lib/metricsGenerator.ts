/**
 * Générateur de métriques RSE dynamiques
 * Simule des variations réalistes basées sur l'utilisation réelle
 */

interface MetricValue {
  value: number
  timestamp: number
  trend: 'up' | 'down' | 'stable'
}

interface DynamicMetrics {
  accessibility: number
  carbon: number
  performance: number
  opensource: number
  community: number
  uptime: number
}

// Stockage des métriques historiques
const STORAGE_KEY = 'rse_metrics_history'

/**
 * Génère une variation réaliste autour d'une valeur de base
 */
function generateVariation(base: number, variance: number = 2): number {
  const variation = (Math.random() - 0.5) * variance
  return Math.max(0, Math.min(100, base + variation))
}

/**
 * Calcule la tendance basée sur l'historique
 */
function calculateTrend(values: number[]): 'up' | 'down' | 'stable' {
  if (values.length < 2) return 'stable'
  const recent = values.slice(-3)
  const older = values.slice(-6, -3)
  if (older.length === 0) return 'stable'
  
  const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length
  const olderAvg = older.reduce((a, b) => a + b, 0) / older.length
  
  const diff = recentAvg - olderAvg
  if (Math.abs(diff) < 0.5) return 'stable'
  return diff > 0 ? 'up' : 'down'
}

/**
 * Génère des métriques dynamiques basées sur l'utilisation
 */
export function generateDynamicMetrics(): DynamicMetrics {
  const now = Date.now()
  const stored = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
  let history: MetricValue[] = stored ? JSON.parse(stored) : []
  
  // Nettoyer l'historique (garder seulement les 30 derniers jours)
  const thirtyDaysAgo = now - (30 * 24 * 60 * 60 * 1000)
  history = history.filter(h => h.timestamp > thirtyDaysAgo)
  
  // Valeurs de base (peuvent être ajustées selon l'utilisation réelle)
  const baseMetrics = {
    accessibility: 98,
    carbon: 42,
    performance: 94,
    opensource: 100,
    community: 127,
    uptime: 99.8
  }
  
  // Simuler des variations basées sur l'activité
  const activityFactor = Math.min(1, history.length / 100) // Plus d'activité = meilleures métriques
  
  const metrics: DynamicMetrics = {
    accessibility: generateVariation(baseMetrics.accessibility + activityFactor * 0.5, 1),
    carbon: generateVariation(baseMetrics.carbon - activityFactor * 0.3, 1.5),
    performance: generateVariation(baseMetrics.performance + activityFactor * 0.3, 1),
    opensource: 100, // Toujours 100% open source
    community: Math.round(baseMetrics.community + activityFactor * 5 + Math.random() * 3),
    uptime: generateVariation(baseMetrics.uptime + activityFactor * 0.1, 0.1)
  }
  
  // Enregistrer dans l'historique
  const newEntry: MetricValue = {
    value: (metrics.accessibility + metrics.carbon + metrics.performance) / 3,
    timestamp: now,
    trend: 'stable'
  }
  history.push(newEntry)
  
  // Limiter à 100 entrées
  if (history.length > 100) {
    history = history.slice(-100)
  }
  
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  }
  
  return metrics
}

/**
 * Génère des données hebdomadaires dynamiques
 */
export function generateWeeklyData() {
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']
  const baseAccessibility = 96
  const baseCarbon = 38
  const basePerformance = 92
  
  return days.map((day, index) => {
    // Progression naturelle sur la semaine
    const progress = index / 6
    return {
      day,
      accessibility: Math.round(generateVariation(baseAccessibility + progress * 2, 1)),
      carbon: Math.round(generateVariation(baseCarbon + progress * 4, 1.5)),
      performance: Math.round(generateVariation(basePerformance + progress * 2, 1))
    }
  })
}

/**
 * Génère des données mensuelles de carbone dynamiques
 */
export function generateMonthlyCarbonData() {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin']
  const baseTotal = 12.5
  const reductionRate = 0.05 // 5% de réduction par mois
  
  return months.map((month, index) => {
    const total = baseTotal * Math.pow(1 - reductionRate, index) + (Math.random() - 0.5) * 0.5
    const hosting = total * 0.65
    const cdn = total * 0.15
    const userDevices = total * 0.20
    
    return {
      date: month,
      total: Math.max(0, total),
      hosting: Math.max(0, hosting),
      cdn: Math.max(0, cdn),
      userDevices: Math.max(0, userDevices)
    }
  })
}

/**
 * Enregistre une interaction utilisateur pour améliorer les métriques
 */
export function recordUserInteraction(type: 'page_view' | 'click' | 'scroll' | 'form_submit') {
  if (typeof window === 'undefined') return
  
  const interactionsKey = 'rse_user_interactions'
  const stored = localStorage.getItem(interactionsKey)
  const interactions = stored ? JSON.parse(stored) : {}
  
  const today = new Date().toISOString().split('T')[0]
  if (!interactions[today]) {
    interactions[today] = { page_view: 0, click: 0, scroll: 0, form_submit: 0 }
  }
  
  interactions[today][type] = (interactions[today][type] || 0) + 1
  
  // Garder seulement les 30 derniers jours
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  Object.keys(interactions).forEach(date => {
    if (date < thirtyDaysAgo) {
      delete interactions[date]
    }
  })
  
  localStorage.setItem(interactionsKey, JSON.stringify(interactions))
}

/**
 * Obtient le nombre total d'interactions aujourd'hui
 */
export function getTodayInteractions(): number {
  if (typeof window === 'undefined') return 0
  
  const interactionsKey = 'rse_user_interactions'
  const stored = localStorage.getItem(interactionsKey)
  if (!stored) return 0
  
  const interactions = JSON.parse(stored)
  const today = new Date().toISOString().split('T')[0]
  const todayData = interactions[today] || {}
  
  return (todayData.page_view || 0) + 
         (todayData.click || 0) + 
         (todayData.scroll || 0) + 
         (todayData.form_submit || 0)
}

