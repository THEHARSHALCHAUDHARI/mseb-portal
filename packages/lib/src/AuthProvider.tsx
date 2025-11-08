'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabaseApi'
import { UserProfile, Language } from '@msebhosoc/types' 
import { User, AuthChangeEvent, Session } from '@supabase/supabase-js'

export interface AuthUser extends UserProfile {
  email: string;
}

interface AuthContextType {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<{ error: any }>
  logout: () => Promise<void>
  loading: boolean
  updateProfile: (data: Partial<UserProfile>) => Promise<{ error: any }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUser()
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event: AuthChangeEvent, session: Session | null) => {
      if (session?.user) {
        await fetchUserProfile(session.user)
      } else {
        setUser(null)
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (session?.user) {
      await fetchUserProfile(session.user)
    } else {
      setLoading(false)
    }
  }

  // --- REVERTED FUNCTION ---
  // This function now correctly fetches any user's profile, not just admins.
  const fetchUserProfile = async (authUser: User) => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', authUser.id)
        .single()

      if (error) throw error
      
      // --- LOGIC FIX ---
      // We set the user as long as a profile exists.
      if (data) {
        setUser({
          ...data,
          // --- TYPE FIX ---
          // Cast the string from DB to the 'Language' type
          language_preference: data.language_preference as Language | null, 
          email: authUser.email!
        })
      } else {
        // No profile found for this auth user, sign them out.
        await supabase.auth.signOut()
        setUser(null)
      }
      // --- END FIX ---

    } catch (error: any) { 
      console.error('Error fetching profile:', error.message || String(error))
      await supabase.auth.signOut() // Also sign out on error
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  // --- REVERTED FUNCTION ---
  // This function now logs in any user with a valid profile.
  const login = async (email: string, password: string) => {
    setLoading(true)
    // 1. Sign in
    const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (loginError) {
      setLoading(false)
      return { error: loginError } // e.g., "Invalid login credentials"
    }

    if (loginData.user) {
      // 2. Immediately fetch profile
      try {
        const { data: profile, error: profileError } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('id', loginData.user.id)
          .single()

        if (profileError) throw profileError

        // 3. --- LOGIC FIX ---
        // Check only if a profile exists, not the role.
        if (profile) {
          // 4. SUCCESS: Set the user state
          setUser({
            ...profile,
            // --- TYPE FIX ---
            language_preference: profile.language_preference as Language | null,
            email: loginData.user.email!
          })
          setLoading(false)
          return { error: null } // Return success to login page
        } else {
          // 5. FAILURE: No profile found
          await supabase.auth.signOut() // Sign them out immediately
          setUser(null)
          setLoading(false)
          // Return an error to the login page
          return { error: { message: 'Profile not found for this user.' } }
        }
        // --- END FIX ---
        
      } catch (error: any) {
        // 6. FAILURE: Some other error
        await supabase.auth.signOut()
        setUser(null)
        setLoading(false)
        return { error: { message: error.message || 'Error verifying user profile.'} }
      }
    }
    
    setLoading(false)
    return { error: { message: 'An unknown error occurred.' } }
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  const updateProfile = async (profileData: Partial<UserProfile>) => {
    if (!user) return { error: new Error('No user logged in') }
    
    const { data, error } = await supabase
      .from('user_profiles')
      .update({
        ...profileData,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)
      .select()
      .single()

    if (!error && data) {
      // --- LOGIC & TYPE FIX ---
      // Removed the admin-only check, just update the profile
      setUser({
        ...data,
        language_preference: data.language_preference as Language | null,
        email: user.email // Keep existing email
      })
      // --- END FIX ---
    }
    
    return { error }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        loading,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}