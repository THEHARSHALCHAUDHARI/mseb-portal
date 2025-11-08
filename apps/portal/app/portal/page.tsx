'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, Button } from "@msebhosoc/ui"
import { useAuth } from '@msebhosoc/lib/AuthProvider'
import { 
  ArrowUpRight,
  ArrowDownLeft,
  History,
  Activity
} from 'lucide-react'
import { supabase } from '@msebhosoc/lib'
import { Transaction } from '@msebhosoc/types'
import Link from 'next/link'

import { PortalSidebar } from '../../components/portal/PortalSidebar'
import TransactionHistory from '../../components/portal/TransactionHistory'
import ActivityLog from '../../components/portal/ActivityLog'
import ChatFeature from '../../components/portal/ChatFeature'
import UserProfile from '../../components/portal/UserProfile'
import ExportData from '../../components/portal/ExportData' 

function DashboardContent({ setActiveTab }: {
  setActiveTab: (tab: string) => void
}) {
  const { user } = useAuth()
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([])
  const [totalBalance, setTotalBalance] = useState(0)

  useEffect(() => {
    if (user) {
      fetchDashboardData()
    }
  }, [user])

  // --- THIS FUNCTION IS UPDATED ---
  const fetchDashboardData = async () => {
    if (!user) return
    try {
      // Run both queries in parallel
      const [recentTxQuery, balanceQuery] = await Promise.all([
        // 1. Get 3 recent transactions for the list
        supabase
          .from('transactions')
          .select('*')
          .eq('user_id', user.id)
          .order('transaction_date', { ascending: false })
          .limit(3),

        // 2. --- FIX: Call the secure database function ---
        //    We pass the user's ID to the function we just created.
        supabase
          .rpc('get_total_balance', { user_id_input: user.id })
      ])

      // --- Handle Recent Transactions (for the list) ---
      if (recentTxQuery.error) throw recentTxQuery.error
      
      const normalized: Transaction[] = (recentTxQuery.data || []).map((t: any) => ({
        ...t,
        updated_at: (t as any).updated_at ?? (t as any).created_at,
        balance: Number((t as any).balance ?? 0),
      }))
      setRecentTransactions(normalized)

      // --- Handle the Total Balance ---
      if (balanceQuery.error) throw balanceQuery.error

      // The 'data' from an rpc call is the value itself (the balance)
      setTotalBalance(balanceQuery.data || 0)

    } catch (error) {
      console.error('Error fetching dashboard data:', (error as any).message || error)
    }
  }
  // --- END OF UPDATED FUNCTION ---


  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">
        Welcome back, {user?.full_name || 'Member'}!
      </h1>

      <Card className="bg-[#435c1a] text-white shadow-lg">
        <CardContent className="p-6">
          <p className="text-sm text-green-100">Your Total Balance</p>
          <p className="text-4xl font-bold mt-2">{formatCurrency(totalBalance)}</p>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <h3 className="text-lg font-semibold">Recent Transactions</h3>
            <Button 
              variant="link" 
              className="text-sm font-medium text-[#435c1a]"
              onClick={() => setActiveTab('transactions')}
            >
              View All
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTransactions.length === 0 ? (
                <p className="text-sm text-gray-500">No recent transactions.</p>
            ) : (
                recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                        transaction.type === 'deposit' || transaction.type === 'loan' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                        {transaction.type === 'deposit' || transaction.type === 'loan' ? ( 
                        <ArrowUpRight className="h-4 w-4 text-green-600" />
                        ) : (
                        <ArrowDownLeft className="h-4 w-4 text-red-600" />
                        )}
                    </div>
                    <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-gray-500">
                        {new Date(transaction.transaction_date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                    </div>
                    </div>
                    <span className={`font-semibold ${
                    transaction.type === 'deposit' || transaction.type === 'loan' ? 'text-green-600' : 'text-red-600'
                    }`}>
                    {transaction.type === 'deposit' || transaction.type === 'loan' ? '+' : '-'}{formatCurrency(Math.abs(transaction.amount))}
                    </span>
                </div>
                ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <h3 className="text-lg font-semibold">Recent Activity</h3>
            <Button 
              variant="link" 
              className="text-sm font-medium text-[#435c1a]"
              onClick={() => setActiveTab('activity')}
            >
              View All
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
             <p className="text-sm text-gray-500">No recent activity.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function PortalPage() {
  const { isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <p className="text-lg font-semibold text-gray-900 mb-4">
              Please log in to access the Member Portal
            </p>
            <Button asChild className="bg-[#435c1a] hover:bg-[#384f15] text-white">
              <a href="/">Go to Homepage</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-1">
      <PortalSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {activeTab === 'dashboard' && <DashboardContent setActiveTab={setActiveTab} />}
        {activeTab === 'transactions' && <TransactionHistory />}
        {activeTab === 'activity' && <ActivityLog />}
        {activeTab === 'chat' && <ChatFeature />}
        {activeTab === 'profile' && <UserProfile />}
        {activeTab === 'export' && <ExportData />}
      </div>
    </div>
  )
}