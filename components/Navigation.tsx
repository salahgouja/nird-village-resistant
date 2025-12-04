'use client'

import { useState } from 'react'
import { Menu, X, Shield, Users, Leaf } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false)

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        setIsOpen(false)
    }

    return (
        <nav className="fixed top-0 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-sm z-50 border-b border-gray-200 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center space-x-2">
                        <Shield className="h-6 w-6 text-nird-primary" />
                        <span className="font-bold text-xl text-nird-dark dark:text-white">Village NIRD</span>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Desktop Navigation */}
                        <div className="hidden md:flex space-x-8">
                            <button
                                onClick={() => scrollToSection('hero')}
                                className="text-nird-dark dark:text-gray-300 hover:text-nird-primary dark:hover:text-nird-primary transition-colors"
                            >
                                Accueil
                            </button>
                            <button
                                onClick={() => scrollToSection('journey')}
                                className="text-nird-dark dark:text-gray-300 hover:text-nird-primary dark:hover:text-nird-primary transition-colors"
                            >
                                Parcours
                            </button>
                            <button
                                onClick={() => scrollToSection('impact')}
                                className="text-nird-dark dark:text-gray-300 hover:text-nird-primary dark:hover:text-nird-primary transition-colors"
                            >
                                Impact
                            </button>
                            <button
                                onClick={() => scrollToSection('community')}
                                className="text-nird-dark dark:text-gray-300 hover:text-nird-primary dark:hover:text-nird-primary transition-colors flex items-center gap-1"
                            >
                                <Users className="h-4 w-4" />
                                Communauté
                            </button>
                            <button
                                onClick={() => scrollToSection('rse')}
                                className="text-nird-dark dark:text-gray-300 hover:text-nird-primary dark:hover:text-nird-primary transition-colors flex items-center gap-1"
                            >
                                <Leaf className="h-4 w-4" />
                                RSE by Design
                            </button>
                            <button
                                onClick={() => scrollToSection('dashboard')}
                                className="text-nird-dark dark:text-gray-300 hover:text-nird-primary dark:hover:text-nird-primary transition-colors"
                            >
                                Dashboard
                            </button>
                        </div>

                        <ThemeToggle />
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="h-6 w-6 text-nird-dark dark:text-white" /> : <Menu className="h-6 w-6 text-nird-dark dark:text-white" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
                    <div className="px-4 pt-2 pb-4 space-y-2">
                        <button
                            onClick={() => scrollToSection('hero')}
                            className="block w-full text-left px-4 py-2 text-nird-dark dark:text-gray-300 hover:bg-nird-primary/10 dark:hover:bg-nird-primary/20 rounded transition-colors"
                        >
                            Accueil
                        </button>
                        <button
                            onClick={() => scrollToSection('journey')}
                            className="block w-full text-left px-4 py-2 text-nird-dark dark:text-gray-300 hover:bg-nird-primary/10 dark:hover:bg-nird-primary/20 rounded transition-colors"
                        >
                            Parcours
                        </button>
                        <button
                            onClick={() => scrollToSection('impact')}
                            className="block w-full text-left px-4 py-2 text-nird-dark dark:text-gray-300 hover:bg-nird-primary/10 dark:hover:bg-nird-primary/20 rounded transition-colors"
                        >
                            Impact
                        </button>
                        <button
                            onClick={() => scrollToSection('community')}
                            className="block w-full text-left px-4 py-2 text-nird-dark dark:text-gray-300 hover:bg-nird-primary/10 dark:hover:bg-nird-primary/20 rounded transition-colors"
                        >
                            Communauté
                        </button>
                        <button
                            onClick={() => scrollToSection('rse')}
                            className="block w-full text-left px-4 py-2 text-nird-dark dark:text-gray-300 hover:bg-nird-primary/10 dark:hover:bg-nird-primary/20 rounded transition-colors"
                        >
                            RSE by Design
                        </button>
                        <button
                            onClick={() => scrollToSection('dashboard')}
                            className="block w-full text-left px-4 py-2 text-nird-dark dark:text-gray-300 hover:bg-nird-primary/10 dark:hover:bg-nird-primary/20 rounded transition-colors"
                        >
                            Dashboard
                        </button>
                    </div>
                </div>
            )}
        </nav>
    )
}

