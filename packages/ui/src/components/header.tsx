'use client'

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@ui/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@ui/components/ui/sheet"
import { Menu, ChevronDown, Languages, User, Settings } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,           
  DropdownMenuSubContent,    
  DropdownMenuSubTrigger     
} from "@ui/components/ui/dropdown-menu"

import { useAuth } from "@msebhosoc/lib/src/AuthProvider" 
import { useTranslation } from "react-i18next" 

const navigation = [
  { name: "home", href: "/" },
  { name: "about_us", href: "/about" },
  { name: "board_of_directors", href: "/board" },
  { name: "loan", href: "/loan" },
  { name: "deposit", href: "/deposit" },
  { name: "financial_status", href: "/financial-status" },
  { name: "contact_us", href: "/contact" },
]

const languages = [
  { code: "en", name: "English", native: "English" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "mr", name: "Marathi", native: "मराठी" },
  { code: "ta", name: "Tamil", native: "தமிழ்" },
  { code: "te", name: "Telugu", native: "తెలుగు" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", native: "മലയാളം" },
  { code: "bn", name: "Bengali", native: "বাংলা" },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "or", name: "Odia", native: "ଓଡ଼ିଆ" },
  { code: "as", name: "Assamese", native: "অসমіయా" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { user, isAuthenticated, logout } = useAuth()
  const { t, i18n } = useTranslation()

  const [currentLanguage, setCurrentLanguage] = useState(languages[0])

  useEffect(() => {
    const lang = languages.find(l => l.code === i18n.language) || languages[0]
    setCurrentLanguage(lang)
  }, [i18n.language])

  const handleLanguageChange = (language: typeof languages[0]) => {
    setCurrentLanguage(language)
    i18n.changeLanguage(language.code)
  }

  return (
    <header className="bg-[#435c1a] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="hidden md:flex justify-between items-center">
          <nav className="flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-6 py-4 text-sm font-medium hover:bg-[#567722] transition-colors relative ${
                  pathname === item.href 
                    ? 'bg-[#384f15] text-white font-semibold' 
                    : 'text-white/90'
                }`}
              >
                {t(`navigation.${item.name}`)}
                {pathname === item.href && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400"></div>
                )}
              </Link>
            ))}
            
            {isAuthenticated && (
              <Link
                href="/portal"
                className={`px-6 py-4 text-sm font-medium hover:bg-[#567722] transition-colors relative ${
                  pathname === '/portal' 
                    ? 'bg-[#384f15] text-white font-semibold' 
                    : 'text-white/90'
                }`}
              >
                Member Portal
                {pathname === '/portal' && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400"></div>
                )}
              </Link>
            )}
          </nav>

          <div className="pr-4 flex items-center space-x-4">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="h-10 px-3 text-white hover:bg-[#567722] border border-white/20 flex items-center space-x-2"
                  >
                    <User className="h-4 w-4" />
                    <span className="text-sm font-medium">
                      {user?.full_name || 'Member'}
                    </span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-white">
                  <DropdownMenuItem asChild>
                    <Link href="/portal" className="cursor-pointer">
                      Member Portal
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/portal/profile" className="cursor-pointer">
                      My Profile
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />
                  
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger className="cursor-pointer">
                      <Languages className="h-4 w-4 mr-2" />
                      <span>Language</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-64 max-h-80 overflow-y-auto">
                      <div className="p-2">
                        {languages.map((language) => (
                          <DropdownMenuItem
                            key={language.code}
                            onClick={() => handleLanguageChange(language)}
                            className={`flex justify-between items-center py-2 px-3 rounded-sm hover:bg-gray-100 hover:text-black cursor-pointer ${
                              currentLanguage?.code === language.code ? 'bg-[#435c1a] text-white' : ''
                            }`}
                          >
                            <div className="flex flex-col items-start">
                              <span className="text-sm font-medium">{language.name}</span>
                              <span className="text-xs opacity-80">{language.native}</span>
                            </div>
                          </DropdownMenuItem>
                        ))}
                      </div>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>

                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={() => logout()}
                    className="cursor-pointer text-red-600"
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="h-10 px-3 text-white hover:bg-[#567722] border border-white/20 flex items-center space-x-2"
                  >
                    <Languages className="h-4 w-4" />
                    <span className="text-sm font-medium">{currentLanguage?.name ?? languages[0]?.name ?? ""}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  align="end" 
                  className="w-64 max-h-80 overflow-y-auto bg-white"
                >
                  <div className="p-2">
                    {languages.map((language) => (
                      <DropdownMenuItem
                        key={language.code}
                        onClick={() => handleLanguageChange(language)}
                        className={`flex justify-between items-center py-2 px-3 rounded-sm hover:bg-gray-100 hover:text-black cursor-pointer ${
                          currentLanguage?.code === language.code ? 'bg-[#435c1a] text-white' : ''
                        }`}
                      >
                        <div className="flex flex-col items-start">
                          <span className="text-sm font-medium">{language.name}</span>
                          <span className="text-xs opacity-80">{language.native}</span>
                        </div>
                      </DropdownMenuItem>
                    ))}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>

        <div className="md:hidden flex justify-between items-center px-4 py-3">
          <div className="text-lg font-bold">
            {t('company_name')}
          </div>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#435c1a] text-white">
              <div className="mb-6 pt-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Languages className="h-5 w-5" />
                  <h3 className="text-lg font-semibold">{t('select_language')}</h3>
                </div>
                <select 
                  className="w-full bg-[#567722] border border-[#384f15] rounded px-3 py-2 text-white"
                  value={currentLanguage?.code ?? languages[0]?.code ?? ""}
                  onChange={(e) => {
                    const lang = languages.find(l => l.code === e.target.value)
                    if (lang) handleLanguageChange(lang)
                  }}
                >
                  {languages.map((language) => (
                    <option key={language.code} value={language.code}>
                      {language.name} - {language.native}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col space-y-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-3 text-base font-medium rounded transition-colors ${
                      pathname === item.href
                        ? 'bg-[#567722] text-white font-semibold border-l-4 border-yellow-400'
                        : 'text-white hover:bg-[#567722]'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {t(`navigation.${item.name}`)}
                  </Link>
                ))}
                
                {isAuthenticated && (
                  <Link
                    href="/portal"
                    className={`px-3 py-3 text-base font-medium rounded transition-colors ${
                      pathname === '/portal'
                        ? 'bg-[#567722] text-white font-semibold border-l-4 border-yellow-400'
                        : 'text-white hover:bg-[#567722]'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    Member Portal
                  </Link>
                )}
              </div>

              {isAuthenticated && (
                <div className="mt-8 p-4 bg-[#567722] rounded-lg">
                  <p className="font-semibold">{user?.full_name}</p>
                  <p className="text-sm opacity-90">Member ID: {user?.member_id}</p>
                  <Button 
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    variant="outline" 
                    className="w-full mt-3 text-white border-white hover:bg-white hover:text-[#435c1a]"
                  >
                    Logout
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="w-full overflow-hidden">
        <div className="min-w-[100%] flex justify-center items-center bg-white">
          <img 
            src="/images/index_06.jpg" 
            alt={t('banner_alt')}
            className="w-full h-auto object-contain"
            style={{ maxHeight: '300px' }}
          />
        </div>
      </div>
    </header>
  )
}

export default Header;