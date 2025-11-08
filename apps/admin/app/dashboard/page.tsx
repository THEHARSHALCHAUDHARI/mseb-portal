'use client'

import { useState } from 'react'
// Import the layout components HERE
import { AdminHeader } from '../../components/AdminHeader'
import { AdminSidebar } from '../../components/AdminSidebar'

// Import the page components to render
import ActivityLogsPage from '../../components/ActivityLogsPage'
import ChatsPage from '../../components/ChatsPage'
import ContentManagementPage from '../../components/ContentManagementPage'
import SettingsPage from '../../components/SettingsPage'
import UsersPage from '../../components/UsersPage'
// Make sure you have created this file from my previous message
import DashboardPage from '../../components/DashboardPage' 

type ActiveComponent = 'dashboard' | 'users' | 'activity' | 'chats' | 'content' | 'settings'

export default function AdminDashboard() {
  // State is now correctly and safely managed here
  const [activeComponent, setActiveComponent] = useState<ActiveComponent>('dashboard')

  // This is the correct structure, just like your Portal example
  return (
    <div className="flex min-h-screen">
      <AdminSidebar 
        activeComponent={activeComponent} 
        onComponentChange={(component) => setActiveComponent(component as ActiveComponent)} 
      />
      <div className="flex-1 flex flex-col">
        <AdminHeader />
        <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
          {/* Conditionally render the correct page component.
            Each component fetches its own data.
          */}
          {activeComponent === 'dashboard' && <DashboardPage />}
          {activeComponent === 'users' && <UsersPage />}
          {activeComponent === 'activity' && <ActivityLogsPage />}
          {activeComponent === 'chats' && <ChatsPage />}
          {activeComponent === 'content' && <ContentManagementPage />}
          {activeComponent === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  )
}