import { Header } from "@msebhosoc/ui"
import { Footer } from "@msebhosoc/ui"
import { Sidebar } from "../../components/Sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@msebhosoc/ui"
import Image from "next/image"

export default function AboutPage() {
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
                  <CardTitle className="text-xl text-white">About us...</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-6 text-gray-700">
                    <p>
                      MSEB Employees Co-op Credit Society Ltd. Mumbai consists of the employees of 
                      Holding Company, MAHAGENCO, MAHADISCOM & MAHATRANSCO.
                    </p>
                    
                    <p>
                      We are very proud to say that society begins in year 1975 as a seed of a co-operative 
                      tree and today after 40 years progress is continued. A seed sowed by Mr Shripati Bilgi 
                      Saheb, Shri V.K.Kulkarni And Mr.K.B.Raut become a big tree having turnover more than 
                      Rs. 84 Crores. It also possible only because of our respected past and present Members, 
                      Members of Managing Committee and working Staff of this Credit Society.
                    </p>

                    <p>
                      Society Managing Committee is always acting with consciousness about rights of members, 
                      benefits of members and welfare. We do respect to the suggestion of members, resulted 
                      to personal attachment of every member about society. The society is always helpful to 
                      fulfilling member dreams, plans and progress.
                    </p>

                    <p>
                      As everybody knows that today life is very speedy and financially unstable, in this 
                      situation information about our credit society and personal financial position with 
                      credit society is must. In this consideration, society has made computerised working 
                      and recently society started SMS service to convey updates to the members.
                    </p>

                    <p>
                      Now the next step committee has taken to have this information at any time and anywhere, 
                      on the occasion of Republic day of India 26th January 2011, we are launching Society&apos;s 
                      own Web Site as www.msebbosoc.com This will be helpful to all members regarding information 
                      like loans, Fixed deposits Scheme and Society&apos;s other Schemes.
                    </p>

                    <p>
                      We are once again thankful to all the members who are giving valuable co-operation to 
                      working committee. You are requested to convey the members to visit on website and share 
                      your updates.
                    </p>

                    <div className="bg-gray-50 p-4 rounded border border-gray-200">
                      <p className="font-semibold text-[#435c1a] text-center">
                        Your valuable co-operation in this regard is expected.
                      </p>
                    </div>

                    {/* Leadership Section - Updated to match Home page exactly */}
                    <div className="border-t border-gray-300 pt-6">
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4 text-center">
                        Our Leadership
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Chairman */}
                        <div className="text-center">
                          <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
                            <Image 
                              src="/images/dr35.jpg" 
                              alt="Mr. Pravin Zanjad - Chairman"
                              width={133}
                              height={150}
                              className="w-[133px] h-[150px] object-cover"
                            />
                          </div>
                          <p className="font-semibold text-gray-800">Mr. Pravin Zanjad</p>
                          <p className="text-gray-600">Chairman (Prakashgad)</p>
                        </div>

                        {/* Secretary */}
                        <div className="text-center">
                          <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
                            <Image 
                              src="/images/dr49.jpg" 
                              alt="Mrs. Sayali Kamble - Hon. Secretary"
                              width={133}
                              height={150}
                              className="w-[133px] h-[150px] object-cover"
                            />
                          </div>
                          <p className="font-semibold text-gray-800">Mrs. Sayali Kamble</p>
                          <p className="text-gray-600">Hon. Secretary (Prakashgad)</p>
                        </div>
                      </div>
                    </div>

                    {/* Society Progress */}
                    <div className="border-t border-gray-300 pt-6">
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Society Progress</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                        <div className="p-4 border border-gray-200 rounded">
                          <p className="text-2xl font-bold text-[#435c1a]">1975</p>
                          <p className="text-gray-600">Established</p>
                        </div>
                        <div className="p-4 border border-gray-200 rounded">
                          <p className="text-2xl font-bold text-[#435c1a]">40+</p>
                          <p className="text-gray-600">Years of Service</p>
                        </div>
                        <div className="p-4 border border-gray-200 rounded">
                          <p className="text-2xl font-bold text-[#435c1a]">84 Cr+</p>
                          <p className="text-gray-600">Annual Turnover</p>
                        </div>
                      </div>
                    </div>

                    {/* Founding Members */}
                    <div className="border-t border-gray-300 pt-6">
                      <h3 className="text-lg font-semibold text-[#435c1a] mb-4">Founding Members</h3>
                      <div className="bg-gray-50 p-4 rounded border border-gray-200">
                        <p className="text-center text-gray-700">
                          We acknowledge the vision and efforts of our founding members:
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 mt-3">
                          <span className="px-3 py-1 bg-[#435c1a] text-white rounded-full text-sm">
                            Mr Shripati Bilgi Saheb
                          </span>
                          <span className="px-3 py-1 bg-[#435c1a] text-white rounded-full text-sm">
                            Shri V.K. Kulkarni
                          </span>
                          <span className="px-3 py-1 bg-[#435c1a] text-white rounded-full text-sm">
                            Mr K.B. Raut
                          </span>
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