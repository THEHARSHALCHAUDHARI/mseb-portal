"use client";
import { Header } from "@msebhosoc/ui"
import { Footer } from "@msebhosoc/ui"
import { Sidebar } from "../../components/Sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@msebhosoc/ui"
import { useRouter } from "next/navigation"

export default function ContactPage() {
  const router = useRouter()

  const handleMembersLogin = () => {
    window.location.href = "http://localhost:3001/"
  }

  const handleDownloadForms = () => {
    router.push('/downloads')
  }

  const handleWelfareReadMore = () => {
    router.push('/welfare')
  }

  const handleEmailClick = () => {
    window.location.href = "mailto:msebsociety@gmail.com"
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Card className="border-[#435c1a]">
                <CardHeader className="bg-[#435c1a] py-2">
                  <CardTitle className="text-xl text-white">Contact us...</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-6 text-gray-700">
                    <div>
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">
                        MSEB Employees Co-op. Credit Soc. Ltd, Mumbai
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-start">
                          <span className="font-semibold min-w-24">Address:</span>
                          <span>
                            407039, Samutra Co-Op.Hsg.Soc.Ltd. Gandhinagar, Bandra (East), Mumbai - 400 051
                          </span>
                        </div>
                        <div className="flex items-start">
                          <span className="font-semibold min-w-24">Manager:</span>
                          <span>
                            Mrs. Kavita Matephod: 8879452277 / 7045208056
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-300 pt-4">
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">
                        Alternate Office
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-start">
                          <span className="font-semibold min-w-24">Address:</span>
                          <span>
                            Basement, Prakashgad, Anant Kanekar Marg, Bandra (East), Mumbai - 400051.
                          </span>
                        </div>
                        <div className="flex items-start">
                          <span className="font-semibold min-w-24">Asst. Manager:</span>
                          <span>
                            Mrs. R. R. Rane: 9920654095 / 26471538
                          </span>
                        </div>
                        <div className="flex items-start">
                          <span className="font-semibold min-w-24">Telephone No:</span>
                          <span>
                            69852200 / 69853535 (Ext. 2335)
                          </span>
                        </div>
                        <div className="flex items-start">
                          <span className="font-semibold min-w-24">Email ID:</span>
                          <button 
                            onClick={handleEmailClick}
                            className="text-[#435c1a] font-medium hover:underline cursor-pointer"
                          >
                            msebsociety@gmail.com
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Quick Links Section */}
                    <div className="border-t border-gray-300 pt-4">
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Quick Links</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div 
                          onClick={handleMembersLogin}
                          className="text-center p-4 border border-[#435c1a] rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                        >
                          <div className="w-12 h-12 bg-[#435c1a] rounded-full flex items-center justify-center mx-auto mb-2">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <p className="font-semibold text-[#435c1a]">Members Login</p>
                        </div>
                        <div 
                          onClick={handleDownloadForms}
                          className="text-center p-4 border border-[#435c1a] rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                        >
                          <div className="w-12 h-12 bg-[#435c1a] rounded-full flex items-center justify-center mx-auto mb-2">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <p className="font-semibold text-[#435c1a]">Download Forms</p>
                        </div>
                        <div 
                          onClick={handleWelfareReadMore}
                          className="text-center p-4 border border-[#435c1a] rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                        >
                          <div className="w-12 h-12 bg-[#435c1a] rounded-full flex items-center justify-center mx-auto mb-2">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                          </div>
                          <p className="font-semibold text-[#435c1a]">Welfare Activities</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Sidebar />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}