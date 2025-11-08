'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, Button, Input } from "@msebhosoc/ui"
import { supabase } from '@msebhosoc/lib'
import { useAuth } from '@msebhosoc/lib/AuthProvider'
import { ChatMessage } from '@msebhosoc/types'
import { Send, Paperclip, Circle } from 'lucide-react'

export default function ChatFeature() {
  const { user } = useAuth()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (user) {
      fetchMessages()
      const subscription = subscribeToMessages()
      // Clean up the subscription on component unmount
      return () => {
        if (subscription) {
          supabase.removeChannel(subscription)
        }
      }
    }
  }, [user])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const fetchMessages = async () => {
    if (!user) return

    try {
      // This query is correct: uses 'or' and 'sender_id'/'receiver_id'
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
        .order('created_at', { ascending: true })

      if (error) throw error
      setMessages(data || [])
    } catch (error) {
      console.error('Error fetching messages:', (error as any).message || String(error))
    }
  }

  const subscribeToMessages = () => {
    if (!user) return

    // This subscription is correct: uses a user-specific channel and filter
    return supabase
      .channel(`chat-${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `or(sender_id.eq.${user.id},receiver_id.eq.${user.id})`
        },
        (payload) => {
          // Avoid adding duplicate messages (which can happen with our sendMessage fix)
          setMessages(prev => {
            if (prev.find(msg => msg.id === payload.new.id)) return prev
            return [...prev, payload.new as ChatMessage]
          })
        }
      )
      .subscribe()
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !user) return

    setLoading(true)
    try {
      // --- THIS IS THE FIX ---
      // 1. Add .select() and .single() to get the new message back
      const { data: newMessageData, error } = await supabase
        .from('chat_messages')
        .insert({
          sender_id: user.id,
          message: newMessage.trim(),
          is_admin: false,
        })
        .select()  // <-- ADDED
        .single()  // <-- ADDED

      if (error) throw error

      // 2. Manually add the new message to our local state
      // This makes it appear instantly without a refresh.
      if (newMessageData) {
        setMessages(prev => [...prev, newMessageData as ChatMessage])
      }
      setNewMessage('')
      // --- END OF FIX ---

    } catch (error) {
      console.error('Error sending message:', (error as any).message || String(error))
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const formatMessageTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // --- JSX is correct, no changes needed below ---
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#435c1a]">Chat with Admin</h1>
      <Card className="border-[#435c1a]">
        <CardContent className="p-0">
          <div className="p-4 border-b bg-[#435c1a] text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#fe7b13] rounded-full flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div>
                  <h3 className="font-semibold">Admin Support</h3>
                  <div className="flex items-center space-x-2 text-sm">
                    <Circle className="h-2 w-2 fill-green-400" />
                    <span>Online</span>
                  </div>
                </div>
              </div>
              <span className="text-sm">Today</span>
            </div>
          </div>
          <div className="h-96 overflow-y-auto p-4 bg-gray-25 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No messages yet. Start a conversation!
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.is_admin ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.is_admin
                        ? 'bg-blue-100 text-gray-800'
                        : 'bg-[#435c1a] text-white'
                    }`}
                  >
                    <p className="text-sm break-words">{message.message}</p>
                    <p className="text-xs opacity-70 mt-1 text-right">
                      {formatMessageTime(message.created_at)}
                    </p>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-4 border-t bg-white">
            <div className="flex space-x-2">
              <Button variant="outline" size="icon" className="flex-shrink-0">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type your message here..."
                className="flex-1"
                disabled={loading}
              />
              <Button 
                onClick={sendMessage}
                disabled={!newMessage.trim() || loading}
                className="bg-[#fe7b13] hover:bg-[#e56a00] text-white flex-shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}