"use client";
import { Header } from "@msebhosoc/ui"
import { Footer } from "@msebhosoc/ui"
import { Sidebar } from "../components/Sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@msebhosoc/ui"
import { Button } from "@msebhosoc/ui"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function HomePage() {
  const router = useRouter()

  const handleReadMore = () => {
    router.push('/about')
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content - Left 3 columns */}
            <div className="lg:col-span-3 space-y-6">
              {/* Welcome Section */}
              <Card className="border-[#435c1a]">
                <CardHeader className="bg-[#435c1a] py-2">
                  <CardTitle className="text-xl text-white">Welcome To Our Website...</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-4 text-gray-700">
                    <p>
                      MSEB Employees Co-op Cr Soc.Ltd. Mumbai consists of the employees of Holding Company, 
                      MAHAGENCO, MAHADISCOM & MAHATRANSCO.
                    </p>
                    
                    <p>
                      We are very proud to say that society begins in year 1975 as a seed of a co-operative tree 
                      and today after 40 years progress is continued. A seed sowed by Mr Shripati Bilgi Saheb, 
                      Shri V.K.Kulkarni And Mr.K.B.Raut become a big tree having turnover more than Rs. 84 Crores. 
                      It also possible only because of our respected past and present Members, Members of Managing 
                      Committee and working Staff of this Credit Society.
                    </p>

                    <div className="text-center">
                      <Button 
                        onClick={handleReadMore}
                        variant="outline" 
                        className="border-[#435c1a] text-[#435c1a] hover:bg-[#435c1a] hover:text-white"
                      >
                        Read more...
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Our Leaders Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-[#435c1a]">
                  <CardHeader className="bg-[#435c1a] py-2">
                    <CardTitle className="text-lg text-white">Our Leaders</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="space-y-6 text-center">
                      <div className="flex flex-col items-center">
                        <div className="border-[3px] border-double border-[#008000] mb-3">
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
                      <div className="flex flex-col items-center">
                        <div className="border-[3px] border-double border-[#008000] mb-3">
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
                  </CardContent>
                </Card>

                {/* Important Announcement */}
                <Card className="border-[#435c1a]">
                  <CardHeader className="bg-[#435c1a] py-2">
                    <CardTitle className="text-lg text-white">Important Announcement</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="text-gray-700">
                      <p className="font-semibold mb-2">
                        w.e.f. 1/7/2023. As per Resolution passed in Special Meeting dated 09/06/2023 it is decided:
                      </p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>
                          To increase Members Monthly Contribution from Rs. 600/- to Rs. 1100/- 
                          (Shares Rs. 1000/- & Murtunjay Yojna Rs. 100/-)
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Awards & Recognition */}
              <Card className="border-[#435c1a]">
                <CardHeader className="bg-[#435c1a] py-2">
                  <CardTitle className="text-lg text-white">Awards & Recognition</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="text-center">
                    <div className="flex justify-center gap-6">
                      <div className="border-[3px] border-double border-[#04A7C1]">
                        <Image 
                          src="/images/1.jpg" 
                          alt="Award 1"
                          width={228}
                          height={360}
                          className="w-[228px] h-[360px] object-cover"
                        />
                      </div>
                      <div className="border-[3px] border-double border-[#04A7C1]">
                        <Image 
                          src="/images/2.jpg" 
                          alt="Award 2"
                          width={228}
                          height={360}
                          className="w-[228px] h-[360px] object-cover"
                        />
                      </div>
                      <div className="border-[3px] border-double border-[#04A7C1]">
                        <Image 
                          src="/images/3-L.jpg" 
                          alt="प्रशंसा"
                          width={228}
                          height={360}
                          className="w-[228px] h-[360px] object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Right 1 column */}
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