'use client'

import { useEffect, useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Button,
  Input
} from '@msebhosoc/ui'
import { Download } from 'lucide-react'
import { getActivityLogs } from '@msebhosoc/lib'

interface ActivityLog {
  id: string
  activity_type: string
  description: string | null // <--- FIX HERE
  ip_address: string | null // <--- FIX HERE
  created_at: string
  user_profiles: {
    full_name: string | null
    member_id: string | null
  } | null
  target_user: {
    full_name: string | null
    member_id: string | null
  } | null
}

export default function ActivityLogsPage() {
  const [activities, setActivities] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    eventType: 'all'
  })

  useEffect(() => {
    loadActivities()
  }, [filters])

  async function loadActivities() {
    try {
      setLoading(true)
      const { data, error } = await getActivityLogs(filters)
      if (error) throw error
      // This line will now work without error
      setActivities(data || [])
    } catch (error) {
      console.error('Error loading activities:', error)
    } finally {
      setLoading(false)
    }
  }

  const getEventTypeColor = (eventType: string) => {
    switch (eventType) {
      case 'login': return 'bg-green-100 text-green-800'
      case 'logout': return 'bg-gray-100 text-gray-800'
      case 'user_creation': return 'bg-blue-100 text-blue-800'
      case 'user_update': return 'bg-yellow-100 text-yellow-800'
      case 'content_update': return 'bg-purple-100 text-purple-800'
      case 'system_update': return 'bg-indigo-100 text-indigo-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Activity Logs</h1>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>System Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <Input 
              type="date" 
              placeholder="From" 
              value={filters.startDate}
              onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
            />
            <Input 
              type="date" 
              placeholder="To" 
              value={filters.endDate}
              onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
            />
            <select 
              className="border rounded px-3 py-2"
              value={filters.eventType}
              onChange={(e) => setFilters(prev => ({ ...prev, eventType: e.target.value }))}
            >
              <option value="all">All Event Types</option>
              <option value="login">Login</option>
              <option value="logout">Logout</option>
              <option value="user_creation">User Creation</option>
              <option value="user_update">User Update</option>
              <option value="content_update">Content Update</option>
              <option value="system_update">System Update</option>
            </select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User/System</TableHead>
                <TableHead>Event Type</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">
                    Loading activities...
                  </TableCell>
                </TableRow>
              ) : activities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                    No activities found
                  </TableCell>
                </TableRow>
              ) : (
                activities.map((activity) => (
                  <TableRow key={activity.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">
                      {new Date(activity.created_at).toLocaleString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </TableCell>
                    <TableCell>
                      {activity.user_profiles?.full_name || 'System'}
                      {activity.user_profiles && (
                        <div className="text-sm text-gray-500">
                          {activity.user_profiles.member_id}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getEventTypeColor(activity.activity_type)}`}>
                        {activity.activity_type.replace('_', ' ').toUpperCase()}
                      </span>
                    </TableCell>
                    <TableCell>{activity.ip_address}</TableCell>
                    <TableCell>{activity.description}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
            <div>Showing 1 to {activities.length} of {activities.length} results</div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Previous</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
