'use client'

import { AuthProvider } from '@msebhosoc/lib'
import { I18nProvider } from '@msebhosoc/lib'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <AuthProvider>
        {children}
      </AuthProvider>
    </I18nProvider>
  )
}