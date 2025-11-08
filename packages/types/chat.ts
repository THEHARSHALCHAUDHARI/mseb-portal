export interface ChatMessage {
  id: string;
  sender_id: string | null;
  receiver_id: string | null;
  message: string;
  is_read: boolean | null;
  is_admin: boolean | null;
  created_at: string;
}

export interface ChatSession {
  id: string;
  user_id: string;
  admin_id: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}