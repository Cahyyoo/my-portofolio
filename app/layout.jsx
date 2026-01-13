import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Dwi Cahyo Mulyo Nugroho | Full-Stack Developer',
  description: 'Computer Engineering student specializing in IoT and AI. Full-stack developer with expertise in Laravel, Vue.js, Next.js, and Flutter.',
  keywords: ['Full Stack Developer', 'IoT', 'AI', 'Laravel', 'Next.js', 'Flutter', 'Web Developer'],
  authors: [{ name: 'Dwi Cahyo Mulyo Nugroho' }],
  openGraph: {
    title: 'Dwi Cahyo Mulyo Nugroho | Full-Stack Developer',
    description: 'Computer Engineering student specializing in IoT and AI',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
