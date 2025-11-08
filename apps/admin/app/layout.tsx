import './globals.css'
import { Inter } from 'next/font/google'
import { Providers } from './providers' // Imports AuthProvider
import { Toaster } from '@msebhosoc/ui' // For any notifications

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'MSEB Admin Portal',
  description: 'Admin portal for MSEB Employees Credit Society',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full bg-gray-100`}>
        <Providers>
          {children}
        </Providers>
        <Toaster />
      </body>
    </html>
  )
}