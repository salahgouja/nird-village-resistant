'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, MessageSquare, Heart, Share2, Plus, Send } from 'lucide-react'

interface Contribution {
  id: number
  author: string
  role: string
  title: string
  content: string
  likes: number
  date: string
  tags: string[]
}

const initialContributions: Contribution[] = [
  {
    id: 1,
    author: 'Marie D.',
    role: 'Enseignante - Lycée Carnot',
    title: 'Migration réussie vers Ubuntu',
    content: 'Nous avons migré 80 machines vers Ubuntu en 3 mois. Les élèves se sont adaptés très rapidement ! Les économies sont impressionnantes.',
    likes: 24,
    date: 'Il y a 2 jours',
    tags: ['Linux', 'Migration', 'Succès']
  },
  {
    id: 2,
    author: 'Jean P.',
    role: 'Administrateur réseau',
    title: 'Solution Nextcloud auto-hébergée',
    content: 'Nous avons installé Nextcloud sur notre serveur local. Plus de dépendance à Google Drive, et les données restent en France !',
    likes: 18,
    date: 'Il y a 5 jours',
    tags: ['Souveraineté', 'Nextcloud', 'Auto-hébergement']
  },
  {
    id: 3,
    author: 'Sophie L.',
    role: 'Éco-déléguée',
    title: 'Sensibilisation à la sobriété numérique',
    content: 'Nous avons organisé une semaine de sensibilisation. Les élèves ont été très réceptifs et ont proposé plein d&apos;idées !',
    likes: 31,
    date: 'Il y a 1 semaine',
    tags: ['Sobriété', 'Sensibilisation', 'Élèves']
  }
]

export default function CommunityContributions() {
  const [contributions, setContributions] = useState<Contribution[]>(initialContributions)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [newContribution, setNewContribution] = useState({
    author: '',
    role: '',
    title: '',
    content: '',
    tags: ''
  })

  const handleLike = (id: number) => {
    setContributions(contributions.map(c => 
      c.id === id ? { ...c, likes: c.likes + 1 } : c
    ))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const contribution: Contribution = {
      id: contributions.length + 1,
      author: newContribution.author,
      role: newContribution.role,
      title: newContribution.title,
      content: newContribution.content,
      likes: 0,
      date: 'À l&apos;instant',
      tags: newContribution.tags.split(',').map(t => t.trim()).filter(t => t)
    }
    setContributions([contribution, ...contributions])
    setNewContribution({ author: '', role: '', title: '', content: '', tags: '' })
    setIsFormOpen(false)
  }

  return (
    <section id="community" className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Users className="h-12 w-12 text-nird-primary mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-nird-dark dark:text-white mb-4">
            Communauté NIRD
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
            Partagez vos expériences, solutions et retours d&apos;usage avec la communauté
          </p>
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="inline-flex items-center gap-2 bg-nird-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-nird-primary/90 transition-colors"
          >
            <Plus className="h-5 w-5" />
            Partager mon expérience
          </button>
        </div>

        {/* Contribution Form */}
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 mb-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-nird-dark dark:text-white mb-4">
              Nouvelle Contribution
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Votre nom"
                  value={newContribution.author}
                  onChange={(e) => setNewContribution({ ...newContribution, author: e.target.value })}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-nird-primary"
                  required
                />
                <input
                  type="text"
                  placeholder="Votre rôle"
                  value={newContribution.role}
                  onChange={(e) => setNewContribution({ ...newContribution, role: e.target.value })}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-nird-primary"
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Titre de votre contribution"
                value={newContribution.title}
                onChange={(e) => setNewContribution({ ...newContribution, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-nird-primary"
                required
              />
              <textarea
                placeholder="Décrivez votre expérience, solution ou retour..."
                value={newContribution.content}
                onChange={(e) => setNewContribution({ ...newContribution, content: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-nird-primary h-32"
                required
              />
              <input
                type="text"
                placeholder="Tags (séparés par des virgules)"
                value={newContribution.tags}
                onChange={(e) => setNewContribution({ ...newContribution, tags: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-nird-primary"
              />
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-nird-secondary text-white px-6 py-2 rounded-lg font-semibold hover:bg-nird-secondary/90"
                >
                  <Send className="h-4 w-4" />
                  Publier
                </button>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  Annuler
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Contributions List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contributions.map((contribution, index) => (
            <motion.div
              key={contribution.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-nird-dark dark:text-white text-lg mb-1">
                    {contribution.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {contribution.author} • {contribution.role}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{contribution.date}</p>
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-4">
                {contribution.content}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {contribution.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-nird-primary/10 dark:bg-nird-primary/20 text-nird-primary dark:text-nird-primary text-xs rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                <button
                  onClick={() => handleLike(contribution.id)}
                  className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                >
                  <Heart className="h-5 w-5" />
                  <span>{contribution.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-nird-primary transition-colors">
                  <Share2 className="h-5 w-5" />
                  <span>Partager</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-nird-primary transition-colors">
                  <MessageSquare className="h-5 w-5" />
                  <span>Commenter</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

