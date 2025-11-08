'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@msebhosoc/ui"
import { supabase } from '@msebhosoc/lib'
import { useAuth } from '@msebhosoc/lib/AuthProvider'
// 1. FIXED: Import 'UserActivity' and 'ActivityType' instead of 'Activity'
import { UserActivity, ActivityType } from '@msebhosoc/types' 
import { Shield, LogOut, Key, User } from 'lucide-react'

// 2. FIXED: The type is 'ActivityType', not 'string'
const getActivityIcon = (type: ActivityType) => { 
  switch (type) {
    case 'login':
      return <Shield className="h-4 w-4 text-green-600" />
    case 'logout':
      return <LogOut className="h-4 w-4 text-gray-600" />
    case 'password_change':
      return <Key className="h-4 w-4 text-blue-600" />
    case 'profile_update':
      return <User className="h-4 w-4 text-purple-600" />
    default:
      return <Shield className="h-4 w-4 text-gray-600" />
  }
}

export default function ActivityLog() {
  const { user } = useAuth()
  // 3. FIXED: Use the 'UserActivity' type
  const [activities, setActivities] = useState<UserActivity[]>([]) 
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchActivities()
    }
  }, [user])

  const fetchActivities = async () => {
    if (!user) return

    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('user_activities') // 4. FIXED: The table is 'user_activities'
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) throw error
      setActivities((data || []) as UserActivity[])
    } catch (error) {
      console.error('Error fetching activities:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#435c1a]">Activity History</h1>

      <Card className="border-[#435c1a]">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-[#435c1a]">
              <TableRow>
                <TableHead className="text-white font-semibold">Activity</TableHead>
                <TableHead className="text-white font-semibold">Date & Time</TableHead>
                <TableHead className="text-white font-semibold">IP Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8">
                    Loading activities...
                  </TableCell>
                </TableRow>
              ) : activities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                    No activities found
                  </TableCell>
                </TableRow>
              ) : (
                activities.map((activity) => (
                  <TableRow key={activity.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        {/* 5. This will now be correctly typed */}
                        {getActivityIcon(activity.activity_type)}
                        <span>{activity.description}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {new Date(activity.created_at).toLocaleString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </TableCell>
                    <TableCell>{activity.ip_address}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}