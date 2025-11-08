'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, Button, Input, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@msebhosoc/ui"
import { Search, Download, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { supabase } from '@msebhosoc/lib'
import { useAuth } from '@msebhosoc/lib/AuthProvider'
// This import will now work
import { Transaction, TransactionType } from '@msebhosoc/types' 

export default function TransactionHistory() {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    type: 'all'
  })

  useEffect(() => {
    if (user) {
      fetchTransactions()
    }
  }, [user, filters])

  const fetchTransactions = async () => {
    if (!user) return

    try {
      setLoading(true)
      let query = supabase
        .from('transactions')
        .select('*')
        .eq('user_id', user.id)
        .order('transaction_date', { ascending: false }) // 1. FIXED: 'date' -> 'transaction_date'

      if (filters.startDate) {
        query = query.gte('transaction_date', filters.startDate) // 2. FIXED: 'date' -> 'transaction_date'
      }
      if (filters.endDate) {
        query = query.lte('transaction_date', filters.endDate) // 3. FIXED: 'date' -> 'transaction_date'
      }
      if (filters.type !== 'all') {
        query = query.eq('type', filters.type as TransactionType)
      }

      const { data, error } = await query

      if (error) throw error
      setTransactions((data || []) as Transaction[])
    } catch (error) {
      console.error('Error fetching transactions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async () => {
    // Export functionality would go here
    console.log('Exporting transactions...')
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#435c1a]">Transaction History</h1>
        <Button 
          onClick={handleExport}
          className="bg-[#fe7b13] hover:bg-[#e56a00] text-white"
        >
          <Download className="h-4 w-4 mr-2" />
          Export to Excel
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-[#435c1a]">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
              <Input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters({...filters, startDate: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
              <Input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters({...filters, endDate: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Type</label>
              <select 
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
                className="w-full border rounded px-3 py-2"
              >
                {/* 4. FIXED: Mapped to your real types */}
                <option value="all">All Types</option>
                <option value="deposit">Deposit</option>
                <option value="withdrawal">Withdrawal</option>
                <option value="loan">Loan</option>
                <option value="payment">Payment</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button 
                onClick={fetchTransactions}
                className="w-full bg-[#435c1a] hover:bg-[#384f15]"
              >
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card className="border-[#435c1a]">
        <CardHeader className="bg-[#435c1a] text-white">
          <CardTitle>Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead className="font-semibold">DATE</TableHead>
                <TableHead className="font-semibold">DESCRIPTION</TableHead>
                <TableHead className="font-semibold">REF NO.</TableHead>
                <TableHead className="font-semibold">TYPE</TableHead>
                <TableHead className="font-semibold text-right">AMOUNT</TableHead>
                {/* 5. REMOVED: 'BALANCE' column, as it's not in your type */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8"> {/* 6. FIXED: colSpan 5 */}
                    Loading transactions...
                  </TableCell>
                </TableRow>
              ) : transactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500"> {/* 7. FIXED: colSpan 5 */}
                    No transactions found
                  </TableCell>
                </TableRow>
              ) : (
                transactions.map((transaction) => (
                  <TableRow key={transaction.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">
                      {/* 8. FIXED: 'date' -> 'transaction_date' */}
                      {new Date(transaction.transaction_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell className="text-gray-500 text-sm">{transaction.reference_number}</TableCell>
                    <TableCell>
                      {/* 9. FIXED: 'credit'/'debit' -> 'deposit'/'withdrawal' etc. */}
                      <span 
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          transaction.type === 'deposit' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {transaction.type === 'deposit' ? (
                          <ArrowUpRight className="h-3 w-3 mr-1" />
                        ) : (
                          <ArrowDownLeft className="h-3 w-3 mr-1" />
                        )}
                        {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                      </span>
                    </TableCell>
                    <TableCell className={`text-right font-semibold ${
                      transaction.type === 'deposit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'deposit' ? '+' : '-'}{formatCurrency(Math.abs(transaction.amount))}
                    </TableCell>
                    {/* 10. REMOVED: 'balance' TableCell */}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pagination would go here */}
    </div>
  )
}