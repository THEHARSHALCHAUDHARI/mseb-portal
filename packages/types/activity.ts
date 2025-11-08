export type ActivityType = 'login' | 'logout' | 'password_change' | 'profile_update';

export interface UserActivity {
  id: string;
  user_id: string | null;
  activity_type: ActivityType;
  description: string | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}