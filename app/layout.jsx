import './globals.css'
import { Inter, Orbitron, JetBrains_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['500', '600', '700', '800', '900'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600', '700'],
})

export const metadata = {
  title: 'Dwi Cahyo Mulyo Nugroho | 3D Outer Space & Full-Stack Portfolio',
  description:
    'Computer Engineering student specializing in Full-Stack Web, Mobile, IoT, and AI Development (Next.js, Rust, Tauri, Laravel, Vue.js, Flutter). Interactive 3D Outer Space Portfolio.',
  keywords: [
    'Full Stack Developer',
    'IoT',
    'AI',
    'Next.js',
    'Rust',
    'Tauri',
    'Laravel',
    'Flutter',
    'Web Developer',
    'Dwi Cahyo Mulyo Nugroho',
  ],
  authors: [{ name: 'Dwi Cahyo Mulyo Nugroho' }],
  openGraph: {
    title: 'Dwi Cahyo Mulyo Nugroho | Full-Stack, IoT & AI Engineer',
    description:
      'Interactive 3D Outer Space Portfolio — Computer Engineering student specializing in Full-Stack, Mobile, IoT & AI systems.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth bg-black ${inter.variable} ${orbitron.variable} ${jetbrainsMono.variable}`}
    >
      <body className={`${inter.className} bg-black text-zinc-100 overflow-x-hidden`}>
        {children}
      </body>
    </html>
  )
}
