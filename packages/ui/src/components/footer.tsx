import Link from "next/link"
import { Building2, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#435c1a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Society Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-3">
              <Building2 className="h-6 w-6 text-yellow-400" />
              <h3 className="text-lg font-bold">MSEB Employees Co-op Credit Society Ltd.</h3>
            </div>
            <p className="text-white/80 text-sm mb-3 max-w-md">
              Serving MSEB employees since 1975 with reliable financial services, 
              competitive loan rates, and secure deposit schemes.
            </p>
            <div className="flex items-center space-x-2 text-sm text-white/80">
              <MapPin className="h-4 w-4" />
              <span>Bandra (East), Mumbai - 400051</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/members-login" className="text-white/80 hover:text-white transition-colors text-sm">
                  Members Login
                </Link>
              </li>
              <li>
                <Link href="/download-forms" className="text-white/80 hover:text-white transition-colors text-sm">
                  Download Forms
                </Link>
              </li>
              <li>
                <Link href="/welfare-activities" className="text-white/80 hover:text-white transition-colors text-sm">
                  Welfare Activities
                </Link>
              </li>
              <li>
                <Link href="/financial-status" className="text-white/80 hover:text-white transition-colors text-sm">
                  Annual Reports
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-semibold mb-3">Contact Us</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-yellow-400" />
                <div>
                  <p className="text-white/80">69852200 / 69853535</p>
                  <p className="text-white/60 text-xs">Ext. 2335</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-yellow-400" />
                <a 
                  href="mailto:msebsociety@gmail.com" 
                  className="text-white/80 hover:text-white transition-colors"
                >
                  msebsociety@gmail.com
                </a>
              </div>
              <div className="pt-1">
                <p className="text-white/60 text-xs font-semibold">Manager</p>
                <p className="text-white/80 text-sm">Mrs. Kavita Matephod</p>
                <p className="text-white/60 text-xs">887942277 / 7045208656</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-6 pt-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-white/80 text-sm">
                &copy; {new Date().getFullYear()} MSEB Employees Co-op Credit Society Ltd., Mumbai. All rights reserved.
              </p>
            </div>
            <div className="flex flex-col items-center md:items-end space-y-1">
              <Link href="/privacy-policy" className="text-white/60 hover:text-white text-xs transition-colors">
                Privacy Policy
              </Link>
              <p className="text-center text-white/50 text-xs">
                Design by Wraith Studioz-Est.2025 <br /> Hosted by Harshal Chaudhari
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}