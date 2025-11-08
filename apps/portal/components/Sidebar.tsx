"use client";

import { useState, useEffect } from "react"
import { Button } from "@msebhosoc/ui"
import { Card, CardContent, CardHeader, CardTitle } from "@msebhosoc/ui"
import { Input } from "@msebhosoc/ui"
import Link from "next/link"
import { useAuth } from "@msebhosoc/lib/src/AuthProvider"
import { useRouter } from "next/navigation"

export function Sidebar() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0)
  const [loginError, setLoginError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  
  const { login, isAuthenticated, user } = useAuth()
  const router = useRouter()

  const newsItems = [
    {
      title: "New Interest Rates on Deposit",
      content: "• 3 months to less than 6 months : 3% • 6 months to less than 12 months : 4% • 12 months to less than 18 months : 5% • 18 months to less than 24 months: 6% • 24 months : 6.5%"
    },
    {
      title: "Unpaid Dividend 2021-2022",
      content: "Members are requested to check the list of unpaid dividends for the year 2021-2022."
    },
    {
      title: "PLA for the Year 2024 - 2025",
      content: "The provisional list of advances (PLA) for the year 2024-2025 has been published."
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % newsItems.length)
    }, 8000)

    return () => clearInterval(interval)
  }, [newsItems.length])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setLoginError("")

    try {
      const email = `${username}`
      const { error } = await login(email, password)
      
      if (error) {
        setLoginError("Invalid username or password")
      } else {
        router.push("/portal")
      }
    } catch (err) {
      setLoginError("Login failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isAuthenticated) {
    return (
      <div className="space-y-6">

        <Card className="border-[#fe7b13] bg-[#435c1a] text-white">
          <CardHeader className="py-2">
            <CardTitle className="text-lg">Welcome, {user?.full_name || 'Member'}!</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 text-center">
            <p className="text-sm mb-4">Member ID: {user?.member_id}</p>
            <Button 
              asChild
              className="w-full bg-[#fe7b13] hover:bg-[#e56a00] text-white font-semibold"
            >
              <Link href="/portal">
                Access Member Portal
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Rest of the sidebar components */}
        <DownloadFormSection />
        <WelfareActivitiesSection />
        <LatestNewsSection 
          newsItems={newsItems} 
          currentNewsIndex={currentNewsIndex} 
          setCurrentNewsIndex={setCurrentNewsIndex} 
        />
        <OurEventsSection />
        <FeedbackSection />
      </div>
    )
  }

  // Show login form if not authenticated
  return (
    <div className="space-y-6">
      {/* Members Login */}
      <Card className="border-[#fe7b13]">
        <CardHeader className="bg-white py-2">
          <CardTitle className="text-lg text-[#fe7b13]">Members Login</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <form onSubmit={handleLogin} className="space-y-3">
            {loginError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded text-sm">
                {loginError}
              </div>
            )}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full"
                placeholder="Enter username"
                required
                disabled={isLoading}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                placeholder="Enter password"
                required
                disabled={isLoading}
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-[#fe7b13] hover:bg-[#e56a00]"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Rest of the sidebar components */}
      <DownloadFormSection />
      <WelfareActivitiesSection />
      <LatestNewsSection 
        newsItems={newsItems} 
        currentNewsIndex={currentNewsIndex} 
        setCurrentNewsIndex={setCurrentNewsIndex} 
      />
      <OurEventsSection />
      <FeedbackSection />
    </div>
  )
}

// Separate components for better organization
function DownloadFormSection() {
  return (
    <Card className="border-[#fe7b13]">
      <CardHeader className="bg-white py-2">
        <CardTitle className="text-lg text-[#fe7b13]">DOWNLOAD FORM</CardTitle>
      </CardHeader>
      <CardContent className="pt-4 text-center">
        <div className="space-y-2">
          <Button asChild className="w-full bg-[#fe7b13] hover:bg-[#e56a00]">
            <Link href="/pdfs/membership_form.pdf" target="_blank">
              DOWNLOAD
            </Link>
          </Button>
          <Link href="/downloads" className="text-[#fe7b13] hover:underline text-sm block">
            read more...
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

function WelfareActivitiesSection() {
  return (
    <Card className="border-[#fe7b13]">
      <CardHeader className="bg-white py-2">
        <CardTitle className="text-lg text-[#fe7b13]">WELFARE ACTIVITIES</CardTitle>
      </CardHeader>
      <CardContent className="pt-4 text-center">
        <div className="mb-4">
          <img 
            src="/images/social.jpg" 
            alt="Welfare Activities" 
            className="w-full h-auto rounded-md mx-auto"
          />
        </div>
        <Link href="/welfare" className="text-[#fe7b13] hover:underline">
          read more...
        </Link>
      </CardContent>
    </Card>
  )
}

function LatestNewsSection({ newsItems, currentNewsIndex, setCurrentNewsIndex }: any) {
  return (
    <Card className="border-[#fe7b13]">
      <CardHeader className="bg-white py-2">
        <CardTitle className="text-lg text-[#fe7b13]">LATEST NEWS</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="h-48 overflow-hidden relative">
          <div 
            className="transition-all duration-1500 ease-in-out"
            style={{ transform: `translateY(-${currentNewsIndex * 100}%)` }}
          >
            {newsItems.map((news: any, index: number) => (
              <div 
                key={index}
                className="h-48 flex flex-col justify-center p-2 border-b border-gray-200 last:border-b-0"
              >
                <p className="font-semibold text-[#fe7b13] text-sm mb-2">{news.title}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{news.content}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center space-x-1 mt-3">
          {newsItems.map((_: any, index: number) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentNewsIndex ? 'bg-[#fe7b13]' : 'bg-gray-300'
              }`}
              onClick={() => setCurrentNewsIndex(index)}
            />
          ))}
        </div>
        <div className="mt-3 text-center">
          <Link href="/news" className="text-[#fe7b13] hover:underline text-sm">
            View all news...
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

function OurEventsSection() {
  return (
    <Card className="border-[#fe7b13]">
      <CardHeader className="bg-white py-2">
        <CardTitle className="text-lg text-[#fe7b13]">OUR EVENTS</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="space-y-2 text-sm">
          <div className="border-b border-gray-200 pb-2">
            <p className="font-semibold text-[#fe7b13]">Unpaid Dividend 2021-2022</p>
          </div>
          <div>
            <p className="font-semibold text-[#fe7b13]">PLA for the Year 2024 - 2025</p>
          </div>
        </div>
        <div className="mt-3 text-center">
          <p className="text-gray-500 text-sm">No upcoming events scheduled.</p>
          <Link href="/events" className="text-[#fe7b13] hover:underline text-sm">
            Past events...
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

function FeedbackSection() {
  return (
    <Card className="border-[#fe7b13]">
      <CardHeader className="bg-white py-2">
        <CardTitle className="text-lg text-[#fe7b13]">FEEDBACK</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <p className="text-sm text-gray-600 text-center">
          We value your feedback. Please share your suggestions with us.
        </p>
        <Button asChild className="w-full mt-3 bg-[#fe7b13] hover:bg-[#e56a00]">
          <Link href="/feedback">
            Submit Feedback
          </Link>
        </Button>
        <div className="mt-2 text-center">
          <Link href="/feedback" className="text-[#fe7b13] hover:underline text-sm">
            read more...
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}