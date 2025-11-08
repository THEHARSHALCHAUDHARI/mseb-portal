'use client'

import { useEffect, useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Textarea,
  Switch
} from '@msebhosoc/ui'
import { FileText, Calendar, Users, Home, Plus, Edit, Trash2 } from 'lucide-react'
import { 
  getNewsArticles, 
  getEvents, 
  getWelfareActivities, 
  getHomePageCards,
  createNewsArticle,
  updateNewsArticle,
  deleteNewsArticle
} from '@msebhosoc/lib'

interface NewsArticle {
  id: string
  title: string
  content: string
  excerpt?: string | null
  image_url?: string | null
  is_published: boolean | null
  published_at?: string | null
  created_at: string | null
  updated_at: string | null
  created_by?: string | null
}
interface Event {
  id: string
  title: string
  description: string
  event_date: string | null
  location?: string | null
  image_url?: string | null
  is_published: boolean | null
  created_at: string | null
  updated_at: string | null
}
interface WelfareActivity {
  id: string
  title: string
  description: string
  image_url?: string | null
  is_published: boolean | null
  created_at: string | null
  updated_at: string | null
}

interface HomePageCard {
  id: string
  title: string
  description: string
  image_url?: string | null
  link?: string | null
  display_order: number | null
  is_active: boolean | null
  created_at: string | null
  updated_at: string | null
  created_by?: string | null
}
 
export default function ContentManagementPage() {
  const [news, setNews] = useState<NewsArticle[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [welfareActivities, setWelfareActivities] = useState<WelfareActivity[]>([])
  const [homePageCards, setHomePageCards] = useState<HomePageCard[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedSection, setSelectedSection] = useState<string | null>(null)

  useEffect(() => {
    loadContent()
  }, [])

  async function loadContent() {
    try {
      const [newsData, eventsData, welfareData, cardsData] = await Promise.all([
        getNewsArticles(),
        getEvents(),
        getWelfareActivities(),
        getHomePageCards()
      ])

      setNews(newsData.data || [])
      setEvents(eventsData.data || [])
      setWelfareActivities(welfareData.data || [])
      setHomePageCards(cardsData.data || [])
    } catch (error) {
      console.error('Error loading content:', error)
    } finally {
      setLoading(false)
    }
  }

  const contentSections = [
    {
      title: 'News',
      description: 'Manage all news articles and updates.',
      icon: FileText,
      stats: {
        total: news.length.toString(),
        lastUpdated: news[0]?.updated_at ? new Date(news[0].updated_at).toLocaleDateString() : 'Never'
      },
      buttonText: 'Manage News',
      data: news
    },
    {
      title: 'Events',
      description: 'Add and manage upcoming events.',
      icon: Calendar,
      stats: {
        total: events.length.toString(),
        lastUpdated: events[0]?.updated_at ? new Date(events[0].updated_at).toLocaleDateString() : 'Never'
      },
      buttonText: 'Manage Events',
      data: events
    },
    {
      title: 'Welfare Activities',
      description: 'Update information on welfare schemes.',
      icon: Users,
      stats: {
        total: welfareActivities.length.toString(),
        lastUpdated: welfareActivities[0]?.updated_at ? new Date(welfareActivities[0].updated_at).toLocaleDateString() : 'Never'
      },
      buttonText: 'Manage Activities',
      data: welfareActivities
    },
    {
      title: 'Home Page Cards',
      description: 'Edit content of home page cards.',
      icon: Home,
      stats: {
        total: homePageCards.length.toString(),
        lastUpdated: homePageCards[0]?.updated_at ? new Date(homePageCards[0].updated_at).toLocaleDateString() : 'Never'
      },
      buttonText: 'Manage Cards',
      data: homePageCards
    }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Content Management</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Content Management</h1>
        <p className="text-gray-600 mt-2">
          Manage content for News, Welfare Activities, Events, and Home page cards.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {contentSections.map((section) => (
          <Card key={section.title} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <section.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{section.title}</CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-4">
                <div className="text-sm text-gray-600">
                  Total {section.title === 'Events' ? 'Upcoming Events' : 
                        section.title === 'Home Page Cards' ? 'Active Cards' : 
                        section.title === 'News' ? 'Articles' : 'Activities'}: {section.stats.total}
                </div>
                <div className="text-sm text-gray-600">
                  Last Updated: {section.stats.lastUpdated}
                </div>
              </div>
              
              <div className="space-y-2">
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => setSelectedSection(section.title)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New
                </Button>
                
                {section.data.slice(0, 3).map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.title}</p>
                      <p className="text-xs text-gray-500">
                        {item.is_published !== undefined ? 
                          (item.is_published ? 'Published' : 'Draft') : 
                          (item.is_active ? 'Active' : 'Inactive')}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={!!selectedSection} onOpenChange={() => setSelectedSection(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New {selectedSection}</DialogTitle>
          </DialogHeader>
          <ContentForm 
            type={selectedSection} 
            onSuccess={() => {
              setSelectedSection(null)
              loadContent()
            }} 
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function ContentForm({ type, onSuccess }: { type: string | null; onSuccess: () => void }) {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Implement create/update logic based on type
      // This would call your Supabase functions
      console.log(`Creating ${type}...`)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      onSuccess()
    } catch (error) {
      console.error('Error creating content:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required />
      </div>
      
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" rows={4} required />
      </div>
      
      {type === 'Events' && (
        <div>
          <Label htmlFor="eventDate">Event Date</Label>
          <Input id="eventDate" name="eventDate" type="datetime-local" required />
        </div>
      )}
      
      <div>
        <Label htmlFor="image">Image URL (Optional)</Label>
        <Input id="image" name="image" type="url" />
      </div>
      
      <div className="flex items-center space-x-2">
        <Switch id="publish" />
        <Label htmlFor="publish">Publish immediately</Label>
      </div>
      
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Creating...' : `Create ${type}`}
      </Button>
    </form>
  )
}