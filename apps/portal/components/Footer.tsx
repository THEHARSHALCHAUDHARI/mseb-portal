import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center text-sm text-gray-600">
          <div className="mb-2">
            <Link href="/privacy-policy" className="hover:text-blue-600 transition-colors">
              Privacy Policy
            </Link>
          </div>
          <div className="text-gray-500">
            Design by Skigi Infotech & Hosted by Rajesh Kamble
          </div>
        </div>
      </div>
    </footer>
  )
}