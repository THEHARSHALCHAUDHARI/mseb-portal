"use client";
import { Header } from "@msebhosoc/ui"
import { Footer } from "@msebhosoc/ui"
import { Sidebar } from "../../components/Sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@msebhosoc/ui"
import { Button } from "@msebhosoc/ui"
import { useRouter } from "next/navigation"

export default function FinancialStatusPage() {
  const router = useRouter()

  const annualReports = [
    { year: "2024-2025", file: "Annual24-25.pdf" },
    { year: "2023-2024", file: "Annual-2024.pdf" },
    { year: "2022-2023", file: "Annual-2023.pdf" },
    { year: "2021-2022", file: "21-22.pdf" },
    { year: "2020-2021", file: "20-21.pdf" },
    { year: "2019-2020", file: "19-20.pdf" },
    { year: "2018-2019", file: "18-19.pdf" },
    { year: "2017-2018", file: "17-18.pdf" },
    { year: "2016-2017", file: "16-17.pdf" },
    { year: "2015-2016", file: "15-16.pdf" }
  ]

  const handleMembersLogin = () => {
    window.location.href = "http://localhost:3001/"
  }

  const handleDownloadForms = () => {
    router.push('/downloads')
  }

  const handleWelfareReadMore = () => {
    router.push('/welfare')
  }

  const handleDownloadPLA = () => {
    window.open('/pdfs/PLA2024-2025.pdf', '_blank')
  }

  const handleDownloadUnpaidDividend = () => {
    window.open('/pdfs/unpaid_dividend_2021-2022.pdf', '_blank')
  }

  const handleDownloadShubhagman = () => {
    window.open('/pdfs/Shubhagman.pdf', '_blank')
  }

  const handleDownloadShubhamangal = () => {
    window.open('/pdfs/Shubhamangal.pdf', '_blank')
  }

  const handleDownloadSevanivrutiForm = () => {
    window.open('/pdfs/SEVANIVRUTII FORM.PDF', '_blank')
  }

  const handleDownloadSevanivrutiRules = () => {
    window.open('/pdfs/SEVANIVRUTII RULES.PDF', '_blank')
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              <Card className="border-[#435c1a]">
                <CardHeader className="bg-[#435c1a] py-2">
                  <CardTitle className="text-xl text-white">Financial Status</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-6 text-gray-700">
                    
                    {/* Annual Reports */}
                    <div>
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Download Annual Reports</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                        {annualReports.map((report) => (
                          <Button
                            key={report.year}
                            onClick={() => window.open(`/pdfs/${report.file}`, '_blank')}
                            variant="outline"
                            className="border-[#435c1a] text-[#435c1a] hover:bg-[#435c1a] hover:text-white"
                          >
                            {report.year}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Additional Financial Documents */}
                    <div className="border-t border-gray-300 pt-6">
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Additional Financial Documents</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Button 
                          onClick={handleDownloadPLA}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] h-16"
                        >
                          PLA for the Year 2024-2025
                        </Button>
                        <Button 
                          onClick={handleDownloadUnpaidDividend}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] h-16"
                        >
                          Unpaid Dividend 2021-2022
                        </Button>
                        <Button 
                          onClick={handleDownloadShubhagman}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] h-16"
                        >
                          Shubhagman Scheme
                        </Button>
                        <Button 
                          onClick={handleDownloadShubhamangal}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] h-16"
                        >
                          Shubhamangal Scheme
                        </Button>
                        <Button 
                          onClick={handleDownloadSevanivrutiForm}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] h-16"
                        >
                          Sevanivruti Form
                        </Button>
                        <Button 
                          onClick={handleDownloadSevanivrutiRules}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] h-16"
                        >
                          Sevanivruti Rules
                        </Button>
                      </div>
                    </div>

                    {/* Quick Links Section */}
                    <div className="border-t border-gray-300 pt-6">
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