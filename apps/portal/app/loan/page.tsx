"use client";
import { Header } from "@msebhosoc/ui"
import { Footer } from "@msebhosoc/ui"
import { Sidebar } from "../../components/Sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@msebhosoc/ui"
import { Button } from "@msebhosoc/ui"
import { useRouter } from "next/navigation"

export default function LoanPage() {
  const router = useRouter()

  const handleApplyOnline = () => {
    router.push('/contact')
  }

  const handleDownloadForm = () => {
    window.open('/pdfs/pink_mt_form.pdf', '_blank')
  }

  const handleDownloadGreenForm = () => {
    window.open('/pdfs/Green_MT_form.pdf', '_blank')
  }

  const handleDownloadEmergencyForm = () => {
    window.open('/pdfs/Emg_Loan_Form.pdf', '_blank')
  }

  const handleViewDetailedRules = () => {
    window.open('/pdfs/MT_Loan_Rules.pdf', '_blank')
  }

  const handleDownloadBondPaper = () => {
    window.open('/pdfs/Bond_Papar_Scancopy.pdf', '_blank')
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
                  <CardTitle className="text-xl text-white">Loan Information</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-6 text-gray-700">
                    <p>Details for Mid Term and Emergency Loans for MSEB members.</p>

                    {/* Mid Term Loan Section */}
                    <div>
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Mid Term Loan</h3>
                      <p className="mb-4">
                        Members can apply based on the eligibility mentioned below. Loan amount revised from 1 Feb 2025.
                      </p>
                      
                      <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-300">
                          <thead>
                            <tr className="bg-gray-100">
                              <th className="border border-gray-300 px-4 py-2 text-left">Gross Salary</th>
                              <th className="border border-gray-300 px-4 py-2 text-left">Loan Limit</th>
                              <th className="border border-gray-300 px-4 py-2 text-left">Bond Franking</th>
                              <th className="border border-gray-300 px-4 py-2 text-left">Service Charge</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              ["UPTO 20,000/-", "5,00,000/-", "100", "200"],
                              ["20,001/- to 25,000/-", "6,00,000/-", "200", "200"],
                              ["25,001/- to 30,000/-", "7,50,000/-", "200", "200"],
                              ["30,001/- to 35,000/-", "9,00,000/-", "200", "200"],
                              ["35,001/- to 40,000/-", "10,50,000/-", "300", "200"],
                              ["40,001/- to 45,000/-", "12,00,000/-", "300", "200"],
                              ["45,001/- to 50,000/-", "13,50,000/-", "300", "200"],
                              ["50,001/- to 55,000/-", "15,00,000/-", "300", "500"],
                              ["55,001/- to 60,000/-", "16,50,000/-", "300", "500"],
                              ["60,001/- to 70,000/-", "18,00,000/-", "300", "500"],
                              ["70,001/- to 80,000/-", "21,00,000/-", "300", "500"],
                              ["80,001/- to 90,000/-", "24,00,000/-", "300", "500"],
                              ["90,001/- to 100,000/-", "25,00,000/-", "300", "500"],
                              ["100,001/- and Above", "30,00,000/-", "300", "500"]
                            ].map((row, index) => (
                              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                {row.map((cell, cellIndex) => (
                                  <td key={cellIndex} className="border border-gray-300 px-4 py-2">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p><strong>Maximum Installment:</strong> 240</p>
                          <p><strong>Interest Rate (w.e.f. 01-10-2024):</strong></p>
                          <ul className="list-disc list-inside ml-4">
                            <li>Up to 10,00,000/-: 9% p.a.</li>
                            <li>Above 10,00,000/-: 9.5% p.a.</li>
                          </ul>
                        </div>
                        <div className="text-center space-y-2">
                          <h4 className="font-semibold mb-2">Ready to Apply?</h4>
                          <Button 
                            onClick={handleApplyOnline}
                            className="w-full bg-[#435c1a] text-[#ffffff] hover:bg-[#567722]"
                          >
                            Apply Online
                          </Button>
                          <Button 
                            onClick={handleDownloadForm}
                            variant="outline" 
                            className="w-full border-[#435c1a] text-[#435c1a]"
                          >
                            Download Pink MT Form
                          </Button>
                          <Button 
                            onClick={handleDownloadGreenForm}
                            variant="outline" 
                            className="w-full border-[#435c1a] text-[#435c1a]"
                          >
                            Download Green MT Form
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* General Loan Rules */}
                    <div className="bg-gray-50 p-4 rounded border border-gray-200">
                      <h4 className="font-semibold text-[#435c1a] mb-2">General Loan Rules</h4>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Repayment for Mid Term Loans is within 240 equal installments (maximum)</li>
                        <li>Deduction is made through salary</li>
                        <li>Members already having a loan from another society are not eligible</li>
                      </ul>
                      <Button 
                        onClick={handleViewDetailedRules}
                        variant="link" 
                        className="text-[#435c1a] p-0 mt-2"
                      >
                        View Detailed Rules →
                      </Button>
                    </div>

                    {/* Surety & Bond Requirements */}
                    <div>
                      <h4 className="font-semibold text-[#435c1a] mb-4">Surety & Bond Requirements</h4>
                      <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-300">
                          <thead>
                            <tr className="bg-gray-100">
                              <th className="border border-gray-300 px-4 py-2 text-left">Loan Amount</th>
                              <th className="border border-gray-300 px-4 py-2 text-left">Required Surety</th>
                              <th className="border border-gray-300 px-4 py-2 text-left">Bond Franking</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              ["Rs. 5,00,000", "1 Surety required", "Rs. 500 Bond"],
                              ["Rs. 5,00,001 to 10,00,000", "2 Surety required", "Rs. 500 Bond"],
                              ["Rs. 10,00,001 to 18,00,000", "3 Surety required", "Rs. 500 Bond"],
                              ["Rs. 18,00,001 to 30,00,000", "4 Surety required", "Rs. 500 Bond"]
                            ].map((row, index) => (
                              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                {row.map((cell, cellIndex) => (
                                  <td key={cellIndex} className="border border-gray-300 px-4 py-2">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-3 text-center">
                        <Button 
                          onClick={handleDownloadBondPaper}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a]"
                        >
                          Download Bond Paper
                        </Button>
                      </div>
                    </div>

                    {/* Emergency Loan */}
                    <div>
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Emergency Loan</h3>
                      <p className="mb-4">For members who need urgent financial help.</p>
                      
                      <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-300">
                          <thead>
                            <tr className="bg-gray-100">
                              <th className="border border-gray-300 px-4 py-2 text-left">Gross Salary</th>
                              <th className="border border-gray-300 px-4 py-2 text-left">Loan Limit</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              ["Upto 50,000/-", "30,000/-"],
                              ["50,001/- to 1,00,000/-", "60,000/-"],
                              ["1,00,001/- and Above", "80,000/-"]
                            ].map((row, index) => (
                              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                {row.map((cell, cellIndex) => (
                                  <td key={cellIndex} className="border border-gray-300 px-4 py-2">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200">
                        <h4 className="font-semibold text-[#435c1a] mb-2">Rules & Conditions</h4>
                        <ul className="list-disc list-inside space-y-1">
                          <li>Member can apply maximum 80,000/-</li>
                          <li>Repayment within 12 equal installments through salary</li>
                          <li>Loan Rate applicable @ 8.5%</li>
                          <li>Service Charge: 100/- (one time)</li>
                        </ul>
                        <div className="mt-3 text-center">
                          <Button 
                            onClick={handleDownloadEmergencyForm}
                            className="bg-[#435c1a] hover:bg-[#567722] text-[#ffffff]"
                          >
                            Download Emergency Loan Form
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Additional Loan Forms */}
                    <div className="border-t border-gray-300 pt-6">
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Additional Loan Forms</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Button 
                          onClick={() => window.open('/pdfs/FD LOAN FORM.pdf', '_blank')}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a]"
                        >
                          FD Loan Form
                        </Button>
                        <Button 
                          onClick={() => window.open('/pdfs/balanceloan.pdf', '_blank')}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a]"
                        >
                          Balance Loan Form
                        </Button>
                        <Button 
                          onClick={() => window.open('/pdfs/atmanirbhar.pdf', '_blank')}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a]"
                        >
                          Atmanirbhar Loan Form
                        </Button>
                        <Button 
                          onClick={() => window.open('/pdfs/change_name.pdf', '_blank')}
                          variant="outline" 
                          className="border-[#435c1a] text-[#435c1a]"
                        >
                          Change Name Form
                        </Button>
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