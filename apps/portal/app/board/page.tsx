"use client";
import { Header } from "@msebhosoc/ui"
import { Footer } from "@msebhosoc/ui"
import { Sidebar } from "../../components/Sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@msebhosoc/ui"
import { Button } from "@msebhosoc/ui"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function BoardPage() {
  const router = useRouter()

  const handleDownloadForm = () => {
    router.push('/downloads')
  }

  const handleWelfareReadMore = () => {
    router.push('/welfare')
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <Card className="border-[#435c1a]">
                <CardHeader className="bg-[#435c1a] py-2">
                  <CardTitle className="text-xl text-white">Board of Directors</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
  <div className="space-y-8 text-gray-700">

    <div className="flex justify-center">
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
    </div>

    <div className="grid grid-cols-3 gap-4 items-start pt-4"> 
      <div className="col-start-1 col-end-2 flex justify-end">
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
      <div className="col-start-3 col-end-4 flex justify-start"> 
        <div className="text-center">
          <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
            <Image 
              src="/images/dr36.jpg" 
              alt="Mr. Shrikant Shinde - Joint Secretary"
              width={133}
              height={150}
              className="w-[133px] h-[150px] object-cover"
            />
          </div>
          <p className="font-semibold text-gray-800">Mr. Shrikant Shinde</p>
          <p className="text-gray-600">Joint Secretary (Kolwa)</p>
        </div>
      </div>
    </div>

    
    <div className="flex justify-center gap-12 pt-4"> 
      <div className="text-center">
        <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
          <Image 
            src="/images/dr43.jpg" 
            alt="Mr. Siddharth Mutatkar - Treasurer"
            width={133}
            height={150}
            className="w-[133px] h-[150px] object-cover"
          />
        </div>
        <p className="font-semibold text-gray-800">Mr. Siddharth Mutatkar</p>
        <p className="text-gray-600">Treasurer (HSSC - Fort)</p>
      </div>
      <div className="text-center">
        <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
          <Image 
            src="/images/dr37.jpg" 
            alt="Mr. Mahesh Ambekar - Joint Treasurer"
            width={133}
            height={150}
            className="w-[133px] h-[150px] object-cover"
          />
        </div>
        <p className="font-semibold text-gray-800">Mr. Mahesh Ambekar</p>
        <p className="text-gray-600">Joint Treasurer (Prakashganga)</p>
      </div>
    </div>

    
    <div className="text-center pt-8">
      <h3 className="text-lg font-semibold text-[#435c1a] mb-6">Directors</h3>
      
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-6 max-w-3xl mx-auto"> 
        
        <div className="text-center">
          <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
            <Image 
              src="/images/dr38.jpg" 
              alt="Mr. Anand Bhagat - Director"
              width={133}
              height={150}
              className="w-[133px] h-[150px] object-cover"
            />
          </div>
          <p className="font-semibold text-gray-800">Mr. Anand Bhagat</p>
          <p className="text-gray-600">Director (Boisar)</p>
        </div>
        
        <div className="text-center">
          <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
            <Image 
              src="/images/dr39.jpg" 
              alt="Mr. Prashant Bhowad - Director"
              width={133}
              height={150}
              className="w-[133px] h-[150px] object-cover"
            />
          </div>
          <p className="font-semibold text-gray-800">Mr. Prashant Bhowad</p>
          <p className="text-gray-600">Director (Prakashgad)</p>
        </div>
        
        <div className="text-center">
          <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
            <Image 
              src="/images/dr40.jpg" 
              alt="Mrs. Vaishali Kale - Director"
              width={133}
              height={150}
              className="w-[133px] h-[150px] object-cover"
            />
          </div>
          <p className="font-semibold text-gray-800">Mrs. Vaishali Kale</p>
          <p className="text-gray-600">Director (Prakashganga)</p>
        </div>
        
        <div className="text-center">
          <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
            <Image 
              src="/images/dr41.jpg" 
              alt="Mr. Pravin Karangutkar - Director"
              width={133}
              height={150}
              className="w-[133px] h-[150px] object-cover"
            />
          </div>
          <p className="font-semibold text-gray-800">Mr. Pravin Karangutkar</p>
          <p className="text-gray-600">Director (Kalyan)</p>
        </div>
       
        <div className="text-center">
          <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
            <Image 
              src="/images/dr44.jpg" 
              alt="Mr. Nilesh Nalawade - Director"
              width={133}
              height={150}
              className="w-[133px] h-[150px] object-cover"
            />
          </div>
          <p className="font-semibold text-gray-800">Mr. Nilesh Nalawade</p>
          <p className="text-gray-600">Director (Panvel)</p>
        </div>
       
        <div className="text-center">
          <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
            <Image 
              src="/images/dr45.jpg" 
              alt="Mr. Santosh Vishwekar - Director"
              width={133}
              height={150}
              className="w-[133px] h-[150px] object-cover"
            />
          </div>
          <p className="font-semibold text-gray-800">Mr. Santosh Vishwekar</p>
          <p className="text-gray-600">Director (Prakashgad)</p>
        </div>
      </div>
    </div>

    
    <div className="flex justify-center gap-12 pt-8"> 
      <div className="text-center">
        <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
          <Image 
            src="/images/dr50.jpg" 
            alt="Mr. Dattatray Narayan Kulkarni - Legal Adviser"
            width={133}
            height={150}
            className="w-[133px] h-[150px] object-cover"
          />
        </div>
        <p className="font-semibold text-gray-800">Mr. Dattatray Narayan Kulkarni</p>
        <p className="text-gray-600">Legal Adviser</p>
      </div>
      <div className="text-center">
        <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[139px] h-[156px] flex items-center justify-center">
          <Image 
            src="/images/dr48.jpg" 
            alt="Mr. Bharatbhushan Belvalkar - Expert Director"
            width={133}
            height={150}
            className="w-[133px] h-[150px] object-cover"
          />
        </div>
        <p className="font-semibold text-gray-800">Mr. Bharatbhushan Belvalkar</p>
        <p className="text-gray-600">Expert Director (Prakashgad)</p>
      </div>
    </div>

    
    <div className="text-center pt-8">
      <h3 className="text-lg font-semibold text-[#435c1a] mb-6">Society Staff</h3>
      
      <div className="border-[3px] border-double border-[#008000] mb-3 mx-auto w-[288px] h-[207px] flex items-center justify-center"> 
        <Image 
          src="/images/staff.jpg" 
          alt="Society Staff"
          width={282}
          height={201}
          className="w-[282px] h-[201px] object-cover"
        />
      </div>
      <p className="font-semibold text-gray-800">Our Dedicated Staff</p>
      <p className="text-gray-600">Serving our members with excellence</p>
    </div>

    <div className="border-t border-gray-300 pt-6">
    </div>
  </div>
</CardContent>
              </Card>
            </div>
            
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