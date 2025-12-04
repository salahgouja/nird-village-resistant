'use client'

import { useState, useEffect } from 'react'
import Hero from '@/components/Hero'
import Journey from '@/components/Journey'
import ImpactCalculator from '@/components/ImpactCalculator'
import CommunityContributions from '@/components/CommunityContributions'
import RSEDesign from '@/components/RSEDesign'
import AccessibilityAudit from '@/components/AccessibilityAudit'
import CarbonFootprint from '@/components/CarbonFootprint'
import RSEDashboard from '@/components/RSEDashboard'
import EcoCertification from '@/components/EcoCertification'
import GreenWebCheck from '@/components/GreenWebCheck'
import BCorpCertification from '@/components/BCorpCertification'
import ExternalAudit from '@/components/ExternalAudit'
import AnnualRSEReport from '@/components/AnnualRSEReport'
import Navigation from '@/components/Navigation'
import { recordUserInteraction } from '@/lib/metricsGenerator'

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    // Enregistrer la visite de la page
    recordUserInteraction('page_view')
    
    // Enregistrer les clics
    const handleClick = () => recordUserInteraction('click')
    document.addEventListener('click', handleClick)
    
    // Enregistrer le scroll (avec throttling)
    let scrollTimeout: NodeJS.Timeout
    const handleScroll = () => {
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        recordUserInteraction('scroll')
      }, 1000)
    }
    window.addEventListener('scroll', handleScroll)
    
    return () => {
      document.removeEventListener('click', handleClick)
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimeout)
    }
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <Navigation />
      <Hero />
      <Journey currentStep={currentStep} setCurrentStep={setCurrentStep} />
      <ImpactCalculator />
      <CommunityContributions />
      <RSEDesign />
      <AccessibilityAudit />
      <CarbonFootprint />
      <RSEDashboard />
      <EcoCertification />
      <GreenWebCheck />
      <BCorpCertification />
      <ExternalAudit />
      <AnnualRSEReport />
    </main>
  )
}

