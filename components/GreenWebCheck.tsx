'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Globe, CheckCircle2, XCircle, AlertCircle, RefreshCw, Leaf } from 'lucide-react'
import { checkGreenHosting, type GreenWebResult } from '@/lib/greenWebApi'

export default function GreenWebCheck() {
  const [isChecking, setIsChecking] = useState(false)
  const [result, setResult] = useState<GreenWebResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [lastCheck, setLastCheck] = useState<Date | null>(null)

  // URL de l'application (à adapter selon le déploiement)
  const appUrl = typeof window !== 'undefined' ? window.location.origin : ''

  const performCheck = async () => {
    if (!appUrl) return

    setIsChecking(true)
    setError(null)

    try {
      // Utilisation de l'API publique (ne nécessite pas de clé)
      const checkResult = await checkGreenHosting(appUrl, {
        useOfficialApi: false,
      })

      setResult(checkResult)
      setLastCheck(new Date())
      localStorage.setItem('greenWebCheck', JSON.stringify({
        result: checkResult,
        timestamp: new Date().toISOString()
      }))
    } catch (err) {
      setError('Erreur lors de la vérification. Utilisation des données en cache.')
      const stored = localStorage.getItem('greenWebCheck')
      if (stored) {
        const data = JSON.parse(stored)
        setResult(data.result)
        setLastCheck(new Date(data.timestamp))
      }
    } finally {
      setIsChecking(false)
    }
  }

  useEffect(() => {
    // Charger le dernier résultat depuis localStorage
    const stored = localStorage.getItem('greenWebCheck')
    if (stored) {
      try {
        const data = JSON.parse(stored)
        setResult(data.result)
        setLastCheck(new Date(data.timestamp))
      } catch (e) {
        // Ignorer les erreurs de parsing
      }
    }

    // Vérifier automatiquement au chargement
    if (appUrl) {
      performCheck()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appUrl])

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Globe className="h-12 w-12 text-green-600" />
          </div>
          <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-4">
            Vérification Green Web Foundation
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Vérification automatique que l&apos;application est hébergée sur une infrastructure verte
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
        >
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <h3 className="text-2xl font-bold text-nird-dark dark:text-white">
              Statut de l&apos;Hébergement
            </h3>
            <button
              onClick={performCheck}
              disabled={isChecking}
              className="flex items-center gap-2 px-4 py-2 bg-nird-primary text-white rounded-lg hover:bg-nird-primary/90 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`h-4 w-4 ${isChecking ? 'animate-spin' : ''}`} />
              {isChecking ? 'Vérification...' : 'Vérifier'}
            </button>
          </div>

          {/* Information sur l&apos;API publique */}
          <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded-lg mb-6">
            <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              Utilisation de l&apos;API Publique
            </h4>
            <p className="text-sm text-green-700 dark:text-green-400">
              Cette application utilise l&apos;API publique gratuite de Green Web Foundation qui ne nécessite pas de clé API. 
              La vérification fonctionne automatiquement pour tous les domaines.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-lg mb-6">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-500" />
                <span className="text-red-700 dark:text-red-300">{error}</span>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-6">
              {/* Résultat principal */}
              <div className={`border-2 rounded-xl p-6 ${
                result.green
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                  : 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
              }`}>
                <div className="flex items-center gap-4 mb-4">
                  {result.green ? (
                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                  ) : (
                    <AlertCircle className="h-10 w-10 text-yellow-600" />
                  )}
                  <div>
                    <h4 className={`text-2xl font-bold ${
                      result.green ? 'text-green-800 dark:text-green-300' : 'text-yellow-800 dark:text-yellow-300'
                    }`}>
                      {result.green ? '✓ Hébergement Vert' : '⚠ Statut Non Déterminé'}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {result.green 
                        ? 'Cette application est hébergée sur une infrastructure alimentée en énergies renouvelables'
                        : 'L&apos;API Green Web Foundation n&apos;a pas pu vérifier ce domaine. Cela peut être dû à un domaine de développement, un domaine non enregistré, ou un hébergeur non référencé. Pour un déploiement en production, choisissez un hébergeur vert certifié.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Détails */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">URL vérifiée</h5>
                  <p className="text-sm text-gray-600 dark:text-gray-400 break-all">{result.url}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Hébergeur</h5>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{result.hostedBy}</p>
                </div>
                {result.hostedByWebsite && (
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h5 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Site de l&apos;hébergeur</h5>
                    <a 
                      href={result.hostedByWebsite} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-nird-primary hover:underline"
                    >
                      {result.hostedByWebsite}
                    </a>
                  </div>
                )}
                {result.partner && (
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h5 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Partenaire</h5>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{result.partner}</p>
                  </div>
                )}
              </div>

              {lastCheck && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Leaf className="h-5 w-5 text-blue-600" />
                    <span className="text-sm text-blue-700 dark:text-blue-300">
                      Dernière vérification : {lastCheck.toLocaleString('fr-FR')}
                    </span>
                  </div>
                </div>
              )}

              {/* Informations supplémentaires */}
              <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-6 text-white mb-6">
                <h4 className="text-xl font-bold mb-3">Pourquoi c&apos;est important ?</h4>
                <ul className="space-y-2 text-sm opacity-90">
                  <li>• Réduction de l&apos;empreinte carbone du numérique</li>
                  <li>• Support des énergies renouvelables</li>
                  <li>• Contribution à la transition énergétique</li>
                  <li>• Transparence sur l&apos;impact environnemental</li>
                </ul>
              </div>

              {/* Recommandations pour déploiement */}
              {!result.green && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                    💡 Recommandations pour un déploiement vert
                  </h4>
                  <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-400">
                    <li>• <strong>Vercel</strong> - Hébergement vert certifié</li>
                    <li>• <strong>Netlify</strong> - Infrastructure 100% renouvelable</li>
                    <li>• <strong>Scaleway</strong> - Datacenters français verts</li>
                    <li>• <strong>OVH</strong> - Engagement environnemental fort</li>
                    <li>• <strong>Infomaniak</strong> - 100% énergies renouvelables (Suisse)</li>
                  </ul>
                  <p className="text-xs text-blue-600 dark:text-blue-500 mt-3">
                    Consultez la liste complète sur{' '}
                    <a
                      href="https://www.thegreenwebfoundation.org/green-web-check/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold"
                    >
                      Green Web Foundation
                    </a>
                  </p>
                </div>
              )}
            </div>
          )}

          {!result && !isChecking && (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400">
                Cliquez sur &quot;Vérifier&quot; pour lancer la vérification
              </p>
            </div>
          )}
        </motion.div>

        {/* Lien vers Green Web Foundation */}
        <div className="mt-8 text-center">
          <a
            href="https://www.thegreenwebfoundation.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-nird-primary hover:underline"
          >
            <Globe className="h-5 w-5" />
            En savoir plus sur Green Web Foundation
          </a>
        </div>
      </div>
    </section>
  )
}

