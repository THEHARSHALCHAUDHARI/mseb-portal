import { createClient, PostgrestResponse } from '@supabase/supabase-js'
import { Database, Tables, User } from '@msebhosoc/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

/* ---------------------------------
   🧮 DASHBOARD DATA
----------------------------------*/
export async function getDashboardStats() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [
    { count: newUsers, error: newUsersError },
    { count: activeUsers, error: activeUsersError },
    { data: transactions, error: transactionsError },
    { data: activeSessions, error: sessionsError }
  ] = await Promise.all([
    supabase.from('user_profiles').select('*', { count: 'exact', head: true }).gte('created_at', today.toISOString()),
    supabase.from('user_profiles').select('*', { count: 'exact', head: true }).eq('status', 'active'),
    supabase.from('transactions').select('amount').gte('transaction_date', today.toISOString()).eq('status', 'completed'),
    supabase.from('user_sessions').select('*').gt('expires_at', new Date().toISOString())
  ])

  const todayTransactions = transactions?.reduce((sum, t) => sum + Number(t.amount), 0) || 0

  return {
    newUsers: newUsers || 0,
    activeUsers: activeUsers || 0,
    todayTransactions,
    activeSessions: activeSessions?.length || 0,
    errors: [newUsersError, activeUsersError, transactionsError, sessionsError].filter(Boolean)
  }
}

/* ---------------------------------
   📈 USER GROWTH / TRENDS
----------------------------------*/
export async function getUserGrowth() {
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
  return await supabase
    .from('user_profiles')
    .select('created_at')
    .gte('created_at', thirtyDaysAgo.toISOString())
    .order('created_at', { ascending: true })
}

export async function getTransactionTrends() {
  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
  return await supabase
    .from('transactions')
    .select('amount, transaction_date')
    .gte('transaction_date', sevenDaysAgo.toISOString())
    .eq('status', 'completed')
    .order('transaction_date', { ascending: true })
}

/* ---------------------------------
   👤 USER MANAGEMENT
----------------------------------*/
export async function getUsers(
  filters?: { status?: string; role?: string; search?: string }
): Promise<PostgrestResponse<User[]>> {
  let query = supabase
    .from('user_profiles')
    .select(`
      id, full_name, email, phone, member_id, status, role, created_at
    `)
    .order('created_at', { ascending: false })

  if (filters?.status && filters.status !== 'all') query = query.eq('status', filters.status)
  if (filters?.role && filters.role !== 'all') query = query.eq('role', filters.role)
  if (filters?.search)
    query = query.or(`full_name.ilike.%${filters.search}%,member_id.ilike.%${filters.search}%,email.ilike.%${filters.search}%`)

  return query as unknown as PostgrestResponse<User[]>
}

export async function updateUserStatus(userId: string, status: string) {
  return await supabase
    .from('user_profiles')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
}

/* ---------------------------------
   🧾 ACTIVITY LOGS
----------------------------------*/
export async function getActivityLogs(filters?: { startDate?: string; endDate?: string; eventType?: string; user?: string }) {
  let query = supabase
    .from('user_activities')
    .select(`
      *, 
      user_profiles!user_activities_user_id_fkey (full_name, member_id),
      target_user:user_profiles!user_activities_target_user_id_fkey (full_name, member_id)
    `)
    .order('created_at', { ascending: false })

  if (filters?.startDate) query = query.gte('created_at', filters.startDate)
  if (filters?.endDate) query = query.lte('created_at', filters.endDate)
  if (filters?.eventType && filters.eventType !== 'all') query = query.eq('activity_type', filters.eventType)
  if (filters?.user) query = query.eq('user_id', filters.user)

  return await query
}

/* ---------------------------------
   💬 CHAT MANAGEMENT (CONSISTENT)
----------------------------------*/

// ✅ Always return { data, error } for chat functions
export async function getAdminChats() {
  const { data, error } = await supabase
    .from('chat_messages')
    .select(`
      *, 
      user_profiles!chat_messages_sender_id_fkey (
        full_name, member_id, status, avatar_url
      )
    `)
    .eq('is_admin', false)
    .order('created_at', { ascending: false })

  if (error) return { data: [], error }

  const grouped = data?.reduce((acc, msg) => {
    if (msg.sender_id) {
      const existing = acc[msg.sender_id]
      if (!existing || new Date(existing.created_at) < new Date(msg.created_at)) acc[msg.sender_id] = msg
    }
    return acc
  }, {} as Record<string, any>)

  return { data: grouped ? Object.values(grouped) : [], error: null }
}

export async function getChatMessages(userId: string) {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .or(`and(sender_id.eq.${userId},is_admin.eq.false),and(receiver_id.eq.${userId},is_admin.eq.true)`)
    .order('created_at', { ascending: true })

  return { data: data || [], error }
}

export async function sendAdminMessage(receiverId: string, content: string, adminUserId: string) {
  const { data, error } = await supabase
    .from('chat_messages')
    .insert({
      sender_id: adminUserId,
      receiver_id: receiverId,
      message: content,
      is_admin: true,
      is_read: false
    })
    .select()
    .single()

  return { data, error }
}

/* ---------------------------------
   📰 CONTENT MANAGEMENT
----------------------------------*/
export async function getNewsArticles() {
  return await supabase.from('news_articles').select('*').order('created_at', { ascending: false })
}

export async function createNewsArticle(article: Omit<Tables<'news_articles'>, 'id' | 'created_at' | 'updated_at'>) {
  return await supabase.from('news_articles').insert(article).select().single()
}

export async function updateNewsArticle(id: string, updates: Partial<Tables<'news_articles'>>) {
  return await supabase.from('news_articles').update(updates).eq('id', id).select().single()
}

export async function deleteNewsArticle(id: string) {
  return await supabase.from('news_articles').delete().eq('id', id)
}

/* ---------------------------------
   🗓️ EVENTS / WELFARE
----------------------------------*/
export async function getEvents() {
  return await supabase.from('events').select('*').order('event_date', { ascending: true })
}

export async function getWelfareActivities() {
  return await supabase.from('welfare_activities').select('*').order('created_at', { ascending: false })
}

export async function getHomePageCards() {
  return await supabase.from('home_page_cards').select('*').order('display_order', { ascending: true })
}

/* ---------------------------------
   ⚙️ SYSTEM SETTINGS
----------------------------------*/
export async function getSystemSettings() {
  return await supabase.from('system_settings').select('*')
}

export async function updateSystemSetting(key: string, value: string) {
  return await supabase
    .from('system_settings')
    .upsert({
      setting_key: key,
      setting_value: value,
      updated_at: new Date().toISOString()
    })
    .select()
}
