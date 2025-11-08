'use client'

import { useState, useEffect } from 'react'
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription
} from '@msebhosoc/ui'
import { 
  Users, 
  Clock, 
  Activity, 
  DatabaseBackup, 
  ArrowUpRight, 
  ArrowDownRight
} from 'lucide-react'
import { getDashboardStats } from '@msebhosoc/lib'

interface DashboardStats {
  newUsers: number
  activeUsers: number
  todayTransactions: number
  activeSessions: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    newUsers: 0,
    activeUsers: 0,
    todayTransactions: 0,
    activeSessions: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStats() {
      try {
        setLoading(true)
        const statsData = await getDashboardStats()
        setStats(statsData)
      } catch (error) {
        console.error('Error loading dashboard stats:', error)
      } finally {
        setLoading(false)
      }
    }
    loadStats()
  }, [])

  const statCards = [
    { 
      name: "Today's New Users", 
      value: stats.newUsers.toString(), 
      icon: Users 
    },
    { 
      name: "Active Sessions", 
      value: stats.activeSessions.toString(), 
      icon: Clock 
    },
    { 
      name: "Today's Transactions", 
      value: `₹${stats.todayTransactions.toLocaleString()}`,
      icon: Activity 
    },
    { 
      name: "Last Backup", 
      value: "Today, 2:15 AM", 
      icon: DatabaseBackup 
    },
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((item) => (
          <Card key={item.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {item.name}
              </CardTitle>
              <item.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{item.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>
              <div className="flex items-center">
                <span className="text-2xl font-bold">1,245</span>
                <span className="ml-2 flex items-center text-sm text-green-600">
                  <ArrowUpRight className="h-4 w-4" />
                  +2.5%
                </span>
              </div>
              <span>vs previous 30 days</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full bg-gray-100 rounded-md flex items-center justify-center">
              <p className="text-gray-500">
                User Growth Chart - {stats.activeUsers} active users
              </p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Transaction Trends</CardTitle>
            <CardDescription>
              <div className="flex items-center">
                <span className="text-2xl font-bold">₹7,80,450</span>
                <span className="ml-2 flex items-center text-sm text-red-600">
                  <ArrowDownRight className="h-4 w-4" />
                  -1.2%
                </span>
              </div>
              <span>vs previous 7 days</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full bg-gray-100 rounded-md flex items-center justify-center">
              <p className="text-gray-500">
                Transaction Trends Chart - ₹{stats.todayTransactions} today
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}