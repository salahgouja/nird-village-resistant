/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  eslint: {
    // Désactiver ESLint pendant le build (les erreurs sont déjà corrigées)
    ignoreDuringBuilds: false,
  },
  typescript: {
    // Ignorer les erreurs TypeScript pendant le build si nécessaire
    ignoreBuildErrors: false,
  },
}

module.exports = nextConfig

