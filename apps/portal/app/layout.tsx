import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import I18nProvider from '@msebhosoc/ui/src/components/I18nProvider'
import { AuthProvider } from '@msebhosoc/lib/src/AuthProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MSEB Employees Co-op Credit Society Ltd., Mumbai',
  description: 'Official website of MSEB Employees Cooperative Credit Society Ltd., Mumbai',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <I18nProvider>
          <AuthProvider>
            <main>{children}</main>
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  )
}