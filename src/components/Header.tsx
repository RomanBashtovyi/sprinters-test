import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false)

  return (
    <header className="border-b bg-white fixed top-0 left-0 right-0 z-[100] shadow-sm">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-[120px] h-14 md:h-16 flex items-center relative">
        <Link to="/" className="flex items-center mr-8">
          <img
            src="/logo.png"
            alt="Sprinters"
            className="h-8 md:h-10"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 flex-1 h-full">
          <Link
            to="/"
            className="text-sm font-bold text-foreground hover:text-primary transition-colors h-full flex items-center"
          >
            Головна
          </Link>
          <Link
            to="/carriers"
            className="text-sm font-bold text-foreground hover:text-primary transition-colors h-full flex items-center"
          >
            Перевізникам
          </Link>
          <Link
            to="/about"
            className="text-sm font-bold text-foreground hover:text-primary transition-colors h-full flex items-center"
          >
            Про нас
          </Link>
          <Link
            to="/profile"
            className="text-sm font-bold text-primary relative h-full flex items-center after:absolute after:bottom-0 after:left-0 after:right-0 after:h-1 after:bg-primary"
          >
            Профіль перевізника
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:gap-3 ml-auto">
          <Button
            variant="ghost"
            className="hidden sm:inline-flex text-sm font-bold text-primary h-9"
          >
            Створити профіль
          </Button>
          <div className="hidden sm:block h-6 w-px bg-border/30"></div>
          <Button className="hidden lg:inline-flex text-sm font-medium rounded-none h-9">
            Увійти
          </Button>

          <button
            onClick={() =>
              setIsMobileMenuOpen(!isMobileMenuOpen)
            }
            className="lg:hidden ml-2 p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-[55]"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="lg:hidden fixed top-0 left-0 right-0 bg-white z-[60] shadow-lg max-h-[90vh] overflow-y-auto">
            <div className="border-b bg-white">
              <div className="max-w-[1440px] mx-auto px-4 h-14 md:h-16 flex items-center justify-between">
                <Link
                  to="/"
                  className="flex items-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <img
                    src="/logo.png"
                    alt="Sprinters"
                    className="h-8 md:h-10"
                  />
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-foreground hover:text-primary transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-4">
              <nav className="flex flex-col py-3">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold text-foreground hover:text-primary transition-colors py-2.5 border-b"
                >
                  Головна
                </Link>
                <Link
                  to="/carriers"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold text-foreground hover:text-primary transition-colors py-2.5 border-b"
                >
                  Перевізникам
                </Link>
                <Link
                  to="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold text-foreground hover:text-primary transition-colors py-2.5 border-b"
                >
                  Про нас
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold text-primary transition-colors py-2.5 border-b"
                >
                  Профіль перевізника
                </Link>
                <div className="mt-3 pt-3 border-t space-y-3">
                  <Button
                    variant="ghost"
                    className="w-full text-sm font-bold text-primary justify-center h-auto py-2"
                    onClick={() =>
                      setIsMobileMenuOpen(false)
                    }
                  >
                    Створити профіль
                  </Button>
                  <Button
                    className="w-full text-sm font-medium rounded-none h-9"
                    onClick={() =>
                      setIsMobileMenuOpen(false)
                    }
                  >
                    Увійти
                  </Button>
                </div>
              </nav>
            </div>
          </div>
        </>
      )}
    </header>
  )
}

export default Header
