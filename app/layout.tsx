import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ThemeScript from './ThemeScript'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Le Village Numérique Résistant - NIRD',
  description: 'Découvrez comment réduire les dépendances numériques et entrer dans la démarche NIRD',
  keywords: 'NIRD, numérique responsable, logiciel libre, éducation, RSE',
  authors: [{ name: 'Équipe Nuit de l\'Info 2025' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme');
                  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (theme === 'dark' || (!theme && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {children}
      </body>
    </html>
  )
}

