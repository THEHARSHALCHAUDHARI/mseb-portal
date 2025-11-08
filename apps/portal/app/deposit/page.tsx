"use client";
import { Header } from "@msebhosoc/ui"
import { Footer } from "@msebhosoc/ui"
import { Sidebar } from "../../components/Sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@msebhosoc/ui"
import { Button } from "@msebhosoc/ui"
import { useRouter } from "next/navigation"

export default function DepositPage() {
  const router = useRouter()

  const handleApplyNow = () => {
    router.push('/contact')
  }

  const handleDownloadRDForm = () => {
    window.open('/pdfs/rd-form.pdf', '_blank')
  }

  const handleDownloadFDForm = () => {
    window.open('/pdfs/FIXED_DEPOSIT_NEW_FORM.pdf', '_blank')
  }

  const handleDownloadDhanvarshaForm = () => {
    window.open('/pdfs/dhanvarsha-form.pdf', '_blank')
  }

  const handleDownloadAkshyaForm = () => {
    window.open('/pdfs/akshya-form.pdf', '_blank')
  }

  const handleDownloadBankECSForm = () => {
    window.open('/pdfs/BANK ECS FORM.pdf', '_blank')
  }

  const handleDownloadNomineeForm = () => {
    window.open('/pdfs/nominee.pdf', '_blank')
  }

  const handleDownloadFinalWithdrawalForm = () => {
    window.open('/pdfs/APPLICATION_FOR_FINAL_BALANCE_WITHDRAWAL.pdf', '_blank')
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Recurring Deposit Scheme */}
              <Card className="border-[#435c1a]">
                <CardHeader className="bg-[#435c1a] py-2">
                  <CardTitle className="text-xl text-white">Recurring Deposit Scheme</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-4 text-gray-700">
                    <p className="text-lg">
                      A disciplined way to save and earn higher returns. Plan your savings for education, festivals, or your future goals.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 border border-gray-200 rounded">
                        <p className="font-semibold text-[#435c1a]">Minimum Investment</p>
                        <p className="text-lg">₹200/- p.m.</p>
                      </div>
                      <div className="text-center p-4 border border-gray-200 rounded">
                        <p className="font-semibold text-[#435c1a]">Interest Rate</p>
                        <p className="text-lg">8% p.a.</p>
                      </div>
                      <div className="text-center p-4 border border-gray-200 rounded">
                        <p className="font-semibold text-[#435c1a]">Duration</p>
                        <p className="text-lg">12 Months</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-[#435c1a] mb-3">Deposit Periods</h4>
                      <p className="mb-3">Choose a period that aligns with your financial goals:</p>
                      
                      <div className="space-y-3">
                        <div className="p-3 border border-gray-200 rounded">
                          <p className="font-semibold">January Recurring Deposit</p>
                          <p className="text-gray-600">Deposit Period: December to November every year</p>
                        </div>
                        <div className="p-3 border border-gray-200 rounded">
                          <p className="font-semibold">Education Recurring Deposit</p>
                          <p className="text-gray-600">Deposit Period: April to March every year</p>
                        </div>
                        <div className="p-3 border border-gray-200 rounded">
                          <p className="font-semibold">Festival Recurring Deposit</p>
                          <p className="text-gray-600">Deposit Period: September to August every year</p>
                        </div>
                      </div>
                      
                      <p className="mt-4 text-sm text-gray-600">
                        *Note: From Oct. 2023, the Interest Rate on Recurring Deposits is 8% p.a. for a duration of 12 months.*
                      </p>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 p-4 rounded">
                      <h4 className="font-semibold text-[#435c1a] mb-2">Premature Withdrawal Conditions</h4>
                      <ol className="list-decimal list-inside space-y-1">
                        <li>If the recurring deposit is withdrawn prematurely, the applicable rate of interest will be <strong>4% p.a.</strong></li>
                        <li>If the recurring deposit is withdrawn prematurely on or before <strong>3 months</strong>, no interest will be given.</li>
                      </ol>
                    </div>

                    <div className="text-center space-y-3">
                      <Button 
                        onClick={handleApplyNow}
                        className="bg-[#435c1a] hover:bg-[#567722] mr-4"
                      >
                        Apply Now
                      </Button>
                      <Button 
                        onClick={handleDownloadRDForm}
                        variant="outline" 
                        className="border-[#435c1a] text-[#435c1a]"
                      >
                        Download RD Form
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Other Deposit Schemes */}
              <Card className="border-[#435c1a]">
                <CardHeader className="bg-[#435c1a] py-2">
                  <CardTitle className="text-xl text-white">Other Deposit Schemes</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-6 text-gray-700">
                    
                    {/* Monthly Fixed Deposit */}
                    <div className="p-4 border border-gray-200 rounded">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#435c1a] mb-2">Monthly Fixed Deposit</h4>
                          <ul className="list-disc list-inside space-y-1">
                            <li><strong>Period:</strong> Maximum 24 Months</li>
                            <li><strong>Minimum Amount:</strong> ₹20,000/-</li>
                            <li><strong>Interest Rate:</strong> 5.5% up to 24 months</li>
                            <li><strong>For Retired Members:</strong> 7% up to 24 months</li>
                            <li><strong>Applicable Date:</strong> 01/08/2020</li>
                          </ul>
                        </div>
                        <Button 
                          onClick={handleDownloadFDForm}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] ml-4"
                        >
                          Download Form
                        </Button>
                      </div>
                    </div>

                    {/* Simple Fixed Deposit */}
                    <div className="p-4 border border-gray-200 rounded">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#435c1a] mb-2">Simple Fixed Deposit</h4>
                          <ul className="list-disc list-inside space-y-1">
                            <li><strong>Minimum Amount:</strong> ₹5,000/-</li>
                            <li><strong>Interest Rates:</strong></li>
                          </ul>
                          <div className="ml-4 mt-2">
                            <p>• 3 months: 3%</p>
                            <p>• 6 months: 4%</p>
                            <p>• 12 months: 5%</p>
                            <p>• 18 months: 6%</p>
                            <p>• 24 months: 6.5%</p>
                          </div>
                          <p className="mt-2"><strong>Special Rate for Retired Members:</strong> 6.7% for 24 Months (From 01.08.2020)</p>
                        </div>
                        <Button 
                          onClick={handleDownloadFDForm}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] ml-4"
                        >
                          Download Form
                        </Button>
                      </div>
                    </div>

                    {/* Dhanvarsha */}
                    <div className="p-4 border border-gray-200 rounded">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#435c1a] mb-2">Dhanvarsha</h4>
                          <ul className="list-disc list-inside space-y-1">
                            <li><strong>Deposit Period:</strong> July-25 to August-2028 (3 years)</li>
                            <li><strong>Interest Rate:</strong> 8%</li>
                            <li><strong>Duration:</strong> 36 months</li>
                            <li><strong>Premature Withdrawal:</strong> No interest if withdrawn before 1 year</li>
                            <li><strong>After 1 year:</strong> 6% p.a. if withdrawn prematurely</li>
                          </ul>
                        </div>
                        <Button 
                          onClick={handleDownloadDhanvarshaForm}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] ml-4"
                        >
                          Download Form
                        </Button>
                      </div>
                    </div>

                    {/* Akshya Vishesh Yojana */}
                    <div className="p-4 border border-gray-200 rounded">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#435c1a] mb-2">Akshya Vishesh Mudat Yojana</h4>
                          <ul className="list-disc list-inside space-y-1">
                            <li><strong>Valid up to:</strong> 30/09/2025</li>
                            <li><strong>6 months to less than 12 months:</strong> 6%</li>
                            <li><strong>18 months to less than 24 months:</strong> 6.5%</li>
                            <li><strong>24 months:</strong> 7%</li>
                            <li><strong>Maximum:</strong> 8% up to 24 months</li>
                          </ul>
                        </div>
                        <Button 
                          onClick={handleDownloadAkshyaForm}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a] ml-4"
                        >
                          Download Form
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Deposit Forms */}
              <Card className="border-[#435c1a]">
                <CardHeader className="bg-[#435c1a] py-2">
                  <CardTitle className="text-xl text-white">Additional Deposit Forms</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button 
                      onClick={handleDownloadBankECSForm}
                      variant="outline" 
                      className="border-[#435c1a] text-[#435c1a] h-16"
                    >
                      Bank ECS Form
                    </Button>
                    <Button 
                      onClick={handleDownloadNomineeForm}
                      variant="outline" 
                      className="border-[#435c1a] text-[#435c1a] h-16"
                    >
                      Nominee Form
                    </Button>
                    <Button 
                      onClick={handleDownloadFinalWithdrawalForm}
                      variant="outline" 
                      className="border-[#435c1a] text-[#435c1a] h-16"
                    >
                      Final Balance Withdrawal Form
                    </Button>
                    <Button 
                      onClick={() => window.open('/pdfs/PRIZE_FORM-24-25.pdf', '_blank')}
                      variant="outline" 
                      className="border-[#435c1a] text-[#435c1a] h-16"
                    >
                      Prize Form 2024-25
                    </Button>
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