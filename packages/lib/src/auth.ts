import { supabase } from './supabaseApi';
import { Database } from '@msebhosoc/types';
import { AuthResponse, User, PostgrestError } from '@supabase/supabase-js'

export type UserProfile = Database['public']['Tables']['user_profiles']['Row'];

export async function signIn(email: string, password: string): Promise<AuthResponse> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
    if (error) {
      console.error('Error signing in:', error);
      return { data, error };
    } return { data, error };
};

export async function signOut(): Promise<AuthResponse> {
  const { error } = await supabase.auth.signOut();
  const data = { user: null, session: null };

  if (error) {
    console.error('Error signing out:', error);
    return { data, error };
  }

  return { data, error: null };
};

export async function getCurrentUser(): Promise<User | null> {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase

    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return data;
}

export async function updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<{ data: UserProfile | null; error: PostgrestError | null }> {
  const { data, error } = await supabase
    .from('user_profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  return { data, error };
}