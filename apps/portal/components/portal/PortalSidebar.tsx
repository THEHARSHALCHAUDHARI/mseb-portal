'use client'

import { useAuth } from '@msebhosoc/lib/AuthProvider'
import { 
  LayoutDashboard, 
  History, 
  Activity, 
  MessageSquare, 
  User, 
  LogOut 
} from 'lucide-react'

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', name: 'Transactions', icon: History },
  { id: 'activity', name: 'Activity', icon: Activity },
  { id: 'chat', name: 'Chat', icon: MessageSquare },
  { id: 'profile', name: 'Profile', icon: User },
]

export function PortalSidebar({ activeTab, setActiveTab }: {
  activeTab: string;
  setActiveTab: (id: string) => void;
}) {
  const { logout } = useAuth()

  return (
    // This sidebar is a flex column, has a fixed width, and will scroll if needed
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
      <div className="p-4 border-b">
        <h1 className="text-xl font-bold text-[#435c1a]">MSEB Credit Society</h1>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-3 px-3 py-2 rounded-md font-medium text-sm w-full text-left ${
                isActive
                  ? 'bg-[#435c1a] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t">
        <button
          onClick={() => logout()}
          className="flex items-center space-x-3 px-3 py-2 rounded-md font-medium text-sm text-gray-700 hover:bg-gray-100 w-full"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}