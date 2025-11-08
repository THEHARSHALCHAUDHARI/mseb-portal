'use client'

import { 
  LayoutDashboard, 
  Users, 
  ListChecks, 
  MessageSquare, 
  FileText, 
  Settings, 
  LogOut 
} from 'lucide-react'
import { useAuth } from '@msebhosoc/lib'

const navigation = [
  { name: 'Dashboard', href: 'dashboard', icon: LayoutDashboard },
  { name: 'Users', href: 'users', icon: Users },
  { name: 'Activity Logs', href: 'activity', icon: ListChecks },
  { name: 'Chats', href: 'chats', icon: MessageSquare },
  { name: 'Content Management', href: 'content', icon: FileText },
  { name: 'Settings', href: 'settings', icon: Settings },
]

interface AdminSidebarProps {
  activeComponent: string
  onComponentChange: (component: string) => void
}

export function AdminSidebar({ activeComponent, onComponentChange }: AdminSidebarProps) {
  const { logout } = useAuth()

  return (
    <aside className="hidden w-64 flex-col border-r bg-white md:flex">
      <div className="flex h-16 items-center border-b px-6">
        <div className="flex items-center gap-2 font-semibold">
          <span className="text-lg text-primary">Admin Portal</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-y-7 overflow-y-auto px-4 py-6">
        <nav className="flex-1">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <div className="text-xs font-semibold leading-6 text-gray-400 mb-2">
                MSEB Employees Credit Society
              </div>
              <ul role="list" className="-mx-2 space-y-1">
                {navigation.map((item) => {
                  const isActive = activeComponent === item.href
                  return (
                    <li key={item.name}>
                      <button
                        onClick={() => onComponentChange(item.href)}
                        className={`
                          group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 w-full text-left
                          ${
                            isActive
                              ? 'bg-primary text-primary-foreground'
                              : 'text-gray-700 hover:bg-gray-50'
                          }
                        `}
                      >
                        <item.icon
                          className={`
                            h-6 w-6 shrink-0
                            ${
                              isActive
                                ? 'text-white'
                                : 'text-gray-400 group-hover:text-primary'
                            }
                          `}
                          aria-hidden="true"
                        />
                        {item.name}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </li>
          </ul>
        </nav>

        <div className="mt-auto">
          <button
            onClick={() => logout()}
            className="
              group -mx-2 flex w-full gap-x-3 rounded-md p-2 text-sm font-semibold leading-6
              text-gray-700 hover:bg-gray-50
            "
          >
            <LogOut
              className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-primary"
              aria-hidden="true"
            />
            Logout
          </button>
        </div>
      </div>
    </aside>
  )
}