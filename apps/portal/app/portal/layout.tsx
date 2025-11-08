import { Header } from '@msebhosoc/ui'; // Make sure this path is correct

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // This div creates a vertical column that fills the screen
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* This main tag is now a flex container that takes all remaining height */}
      {/* overflow-hidden is important to prevent double scrollbars */}
      <main className="flex flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  )
}