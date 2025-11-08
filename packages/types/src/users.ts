export interface User {
  id: string
  full_name: string
  email: string
  phone: string | null
  member_id: string
  status: string
  role: string
  created_at: string
}
export interface UserProfile {
  id: string
  full_name: string | null
  member_id: string | null
  phone: string | null
  address: string | null
  language_preference: Language | null
  created_at: string
  updated_at: string
}
export interface UserProfileInsert {
  id: string
  full_name?: string | null
  member_id?: string | null
  phone?: string | null
  address?: string | null
  language_preference?: Language | null
  created_at?: string
  updated_at?: string
}
export interface UserProfileUpdate {
  full_name?: string | null
  member_id?: string | null
  phone?: string | null
  address?: string | null
  language_preference?: Language | null
  updated_at?: string
}

export interface UserProfile {
  id: string;
  full_name: string | null;
  phone: string | null;
  address: string | null;
  member_id: string | null;
  language_preference: Language | null;
  created_at: string;
  updated_at: string;
  date_of_birth: string | null;
  national_id: string | null;
  role: string | null;
}

export interface UserSession {
  user: {
    id: string;
    email?: string;
  } | null;
}

export type Language = 'en' | 'mr';