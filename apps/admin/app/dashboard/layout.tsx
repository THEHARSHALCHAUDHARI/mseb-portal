'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@msebhosoc/lib' 

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // --- FIX 1: Get the logout function ---
  const { user, isAuthenticated, loading: authLoading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!authLoading) {
      if (!isAuthenticated) {
        router.replace('/') // Not logged in, send to login
      } 
      else if (isAuthenticated && user?.role !== 'admin') {
        // --- FIX 2: Log out the user before redirecting ---
        // This is a security measure and breaks the loop.
        logout()
        router.replace('/') 
      }
    }
  }, [isAuthenticated, authLoading, router, user, logout]) // <-- Add logout

  if (authLoading || !isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Verifying access...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}