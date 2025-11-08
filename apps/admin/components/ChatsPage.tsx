'use client'

import { useAuth } from "@msebhosoc/lib"
import { ChatMessage } from "@msebhosoc/types" 
import { useEffect, useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Button,
  ScrollArea
} from '@msebhosoc/ui'
import { Search, Send, Paperclip } from 'lucide-react'
import { getAdminChats, getChatMessages, sendAdminMessage } from '@msebhosoc/lib'

interface Chat {
  id: string
  sender_id: string
  message: string
  created_at: string
  user_profiles: {
    full_name: string
    member_id: string
    status: string
  }
}

// 2. Removed the incorrect local ChatMessage interface
//    We now use the imported one.

export default function ChatsPage() {
  const [chats, setChats] = useState<Chat[]>([])
  const [activeChat, setActiveChat] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([]) // This now uses the shared type
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const { user } = useAuth() // Get user at the top level

  useEffect(() => {
    loadChats()
  }, [])

  useEffect(() => {
    if (activeChat) {
      loadMessages(activeChat)
    }
  }, [activeChat])

  async function loadChats() {
    try {
      const { data, error } = await getAdminChats()
      if (error) throw error
      setChats(data as Chat[])
      if (data.length > 0 && !activeChat) {
        setActiveChat((data as Chat[])[0].sender_id)
      }
    } catch (error) {
      console.error('Error loading chats:', (error as any).message || String(error))
    } finally {
      setLoading(false)
    }
  }

  async function loadMessages(userId: string) {
    try {
      const { data, error } = await getChatMessages(userId)
      if (error) throw error
      
      // 4. Ensure normalization matches the shared ChatMessage type
      const normalized: ChatMessage[] = (data ?? []).map((m: any) => ({
        id: m.id,
        sender_id: m.sender_id,
        message: m.message,
        is_admin: m.is_admin, // Pass the value directly (null, true, or false)
        created_at: m.created_at,
        is_read: m.is_read,
        receiver_id: m.receiver_id
      }))
      setMessages(normalized)
    } catch (error) {
      // 3. Improved error logging
      console.error('Error loading messages:', (error as any).message || String(error))
    }
  }

  async function handleSendMessage() {
    if (!newMessage.trim() || !activeChat || !user) return

    const tempMessage: ChatMessage = {
      id: crypto.randomUUID(), // A temporary unique ID for React's key
      sender_id: user.id,
      receiver_id: activeChat,
      message: newMessage.trim(),
      is_admin: true,
      is_read: false,
      created_at: new Date().toISOString()
    }

    // 5. Optimistic UI update for instant message sending
    setMessages(prev => [...prev, tempMessage])
    setNewMessage('')

    try {
      // Send the message to the backend
      const { error } = await sendAdminMessage(activeChat, tempMessage.message, user.id)
      
      if (error) {
        // If error, log it and remove the optimistic message
        console.error('Error sending message:', (error as any).message || String(error))
        setMessages(prev => prev.filter(msg => msg.id !== tempMessage.id)) // Revert
        setNewMessage(tempMessage.message) // Put message back in input
      } else {
        // On success, reload messages to get the real ID and timestamp from DB
        loadMessages(activeChat)
      }
    } catch (error) {
      // 3. Improved error logging
      console.error('Error sending message:', (error as any).message || String(error))
      setMessages(prev => prev.filter(msg => msg.id !== tempMessage.id)) // Revert
      setNewMessage(tempMessage.message) // Put message back in input
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const activeChatUser = chats.find(chat => chat.sender_id === activeChat)?.user_profiles

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
      {/* Chat List */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Chats</CardTitle>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search members..."
              className="pl-9"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[500px]">
            <div className="flex border-b">
              <button className="flex-1 py-3 text-sm font-medium border-b-2 border-primary text-primary">
                Active
              </button>
              <button className="flex-1 py-3 text-sm font-medium text-gray-500">
                Resolved
              </button>
            </div>
            {loading ? (
              <div className="p-4 text-center text-gray-500">Loading chats...</div>
            ) : chats.length === 0 ? (
              <div className="p-4 text-center text-gray-500">No active chats</div>
            ) : (
              chats.map((chat) => (
                <div
                  key={chat.sender_id}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                    activeChat === chat.sender_id ? 'bg-primary/5' : ''
                  }`}
                  onClick={() => setActiveChat(chat.sender_id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                          {chat.user_profiles.full_name?.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                          chat.user_profiles.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                        }`} />
                      </div>
                      <div>
                        <div className="font-semibold">{chat.user_profiles.full_name}</div>
                        <div className="text-sm text-gray-600 truncate max-w-[150px]">
                          {chat.message}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(chat.created_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Chat Window */}
      <Card className="lg:col-span-2 flex flex-col">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {activeChatUser && (
                <>
                  <div className="relative">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                      {activeChatUser.full_name?.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                      activeChatUser.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{activeChatUser.full_name}</CardTitle>
                    <div className="text-sm text-green-600">Online</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-0">
          <ScrollArea className="h-[400px] p-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.is_admin ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-lg px-4 py-2 ${
                      msg.is_admin
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p>{msg.message}</p>
                    <p className={`text-xs mt-1 ${
                      msg.is_admin ? 'text-primary-foreground/70' : 'text-gray-500'
                    }`}>
                      {new Date(msg.created_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
                disabled={!activeChat}
              />
              <Button 
                onClick={handleSendMessage}
                disabled={!newMessage.trim() || !activeChat}
                className="bg-primary hover:bg-primary/90"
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