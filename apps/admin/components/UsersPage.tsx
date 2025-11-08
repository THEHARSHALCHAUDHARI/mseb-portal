'use client'

import { useEffect, useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Input,
  Badge
} from '@msebhosoc/ui'
import { Search, Download, Eye, Edit, MoreVertical } from 'lucide-react'

// --- FIX 1: Define your backend's URL ---
const API_BASE_URL = 'http://localhost:3002/api' // <-- Using port 3002

interface User {
  id: string
  full_name: string
  email: string
  phone: string | null
  member_id: string
  status: string
  role: string
  created_at: string
}

async function getUsers(filters: { search: string; status: string; role: string }): Promise<{ data: User[] | null; error: unknown }> {
  try {
    const params = new URLSearchParams()
    if (filters.search) params.set('search', filters.search)
    if (filters.status && filters.status !== 'all') params.set('status', filters.status)
    if (filters.role && filters.role !== 'all') params.set('role', filters.role)

    const res = await fetch(`${API_BASE_URL}/users?${params.toString()}`, { cache: 'no-cache' })
    
    if (!res.ok) {
      const text = await res.text()
      return { data: null, error: text || new Error('Failed to fetch users') }
    }
    const data = await res.json()
    return { data, error: null }
  } catch (err) {
    return { data: null, error: err }
  }
}

async function updateUserStatus(userId: string, newStatus: string): Promise<{ error: unknown }> {
  try {
    const res = await fetch(`${API_BASE_URL}/users/${encodeURIComponent(userId)}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    
    if (!res.ok) {
      const text = await res.text()
      // --- FIX 1 (Line 65): Removed 'data: null' to match the Promise type ---
      return { error: text || new Error('Failed to update status') }
    }
    return { error: null }
  } catch (err) {
    // --- FIX 1 (cont.): Removed 'data: null' to match the Promise type ---
    return { error: err }
  }
}

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    role: 'all'
  })

  useEffect(() => {
    loadUsers()
  }, [filters])

  async function loadUsers() {
    try {
      setLoading(true)
      const { data, error } = (await getUsers(filters)) as { data: User[] | null; error: unknown }
      if (error) throw error
      setUsers(data ?? [])
    } catch (error) {
      console.error('Error loading users:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleStatusUpdate(userId: string, newStatus: string) {
    try {
      const { error } = await updateUserStatus(userId, newStatus)
      if (error) throw error
      
      // Update local state
      setUsers(users.map(user => 
        user.id === userId ? { ...user, status: newStatus } : user
      ))
    } catch (error) {
      console.error('Error updating user status:', error)
    }
  }

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-red-100 text-red-800',
    pending: 'bg-yellow-100 text-yellow-800'
  }

  const roleColors = {
    admin: 'bg-blue-100 text-blue-800',
    member: 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-gray-600">
            Manage all users in the system, view their profiles, and edit their details.
          {/* --- FIX 2 (Line 128): Corrected closing tag --- */}
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Download className="h-4 w-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search by name, employee ID..."
                className="w-full pl-9"
                value={filters.search}
                // --- FIX 3 (Line 147): Corrected e.g'et.value to e.target.value ---
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
              />
            </div>
            <select 
              className="border rounded px-3 py-2 text-sm"
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
            <select 
              className="border rounded px-3 py-2 text-sm"
              value={filters.role}
              onChange={(e) => setFilters(prev => ({ ...prev, role: e.target.value }))}
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="member">Member</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* User Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="animate-pulse overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center mb-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              {/* --- FIX 4 (Line 188): Corrected ClickardContent to CardContent --- */}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {users.map((user) => (
            <Card key={user.id} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center mb-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold mb-3">
                    {user.full_name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="font-bold text-lg">{user.full_name}</h3>
                  <p className="text-sm text-gray-500">ID: {user.member_id}</p>
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <p className="text-gray-600 truncate">{user.email}</p>
                  <p className="text-gray-600">{user.phone || 'No phone'}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className={statusColors[user.status as keyof typeof statusColors]}>
                    {user.status}
                  </Badge>
                  <Badge variant="secondary" className={roleColors[user.role as keyof typeof roleColors]}>
                    {user.role}
                  </Badge>
                </div>

                <div className="flex gap-2">
                  <select 
                    className="flex-1 text-sm border rounded px-2 py-1"
                    value={user.status}
                    onChange={(e) => handleStatusUpdate(user.id, e.target.value)}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              </CardContent>
              <div className="flex items-center justify-around p-3 border-t bg-gray-50">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Eye className="h-4 w-4 text-gray-600" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Edit className="h-4 w-4 text-gray-600" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4 text-gray-600" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      
      <div className="flex justify-center items-center gap-2">
        <Button variant="outline" size="sm">1</Button>
        <Button variant="outline" size="sm">2</Button>
        <Button variant="outline" size="sm">3</Button>
        <span className="px-2">...</span>
        <Button variant="outline" size="sm">10</Button>
      </div>
    </div>
  )
}