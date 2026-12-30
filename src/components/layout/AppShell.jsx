import Navbar from './Navbar'
import Footer from './Footer'
import CustomCursor from '../cursor/CustomCursor'

/**
 * Application shell.
 * Provides the global frame (background atmosphere, nav, main, footer)
 * that every page/section renders within.
 */
export default function AppShell({ children }) {
  return (
    <div className="relative min-h-svh bg-ink text-paper">
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-full focus:bg-violet focus:px-5 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Ambient background layers */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-ink" />
        <div className="absolute inset-0 bg-grid opacity-[0.35]" />
        <div className="absolute left-[-10%] top-[-10%] h-[520px] w-[520px] rounded-full bg-violet-glow/15 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-5%] h-[420px] w-[420px] rounded-full bg-electric/10 blur-[140px]" />
        <div className="absolute inset-0 bg-noise mix-blend-soft-light" />
      </div>

      <div className="relative z-10 flex min-h-svh flex-col">
        <Navbar />
        <main id="main-content" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  )
}
