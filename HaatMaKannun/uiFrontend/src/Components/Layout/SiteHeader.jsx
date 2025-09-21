import { Link, NavLink, useLocation } from "react-router-dom";
import Logopic from "../../assets/logo.png"
import { useEffect, useState } from "react";
export default function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const link = document.createElement("link")
    link.href =
      "https://fonts.googleapis.com/css?family=Playfair+Display:700,900|Lato:400,700&display=swap"
    link.rel = "stylesheet"
    document.head.appendChild(link)

    return () => {
      document.head.removeChild(link)
    }
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#1A2E4B] to-[#1E3A8A] border-b border-[#2F446D] shadow-xl backdrop-blur-sm">
      <div className="flex h-16 md:h-20 items-center px-4">
        {/* Logo section */}
        <Link to="/" className="flex items-center flex-none gap-2 md:gap-3">
          <img
            src={Logopic}
            alt="Logo"
            className="h-12 w-12 md:h-20 md:w-20"
          />
          <span
            className="text-lg md:text-2xl font-serif font-bold tracking-tight text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="hidden xs:inline">Hamro Adhikar</span>
            <span className="xs:hidden">HAMRO ADHIKAR</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-center">
          {[
            { to: "/", label: "Home" },
            { to: "/lawyers", label: "Get Expert Advice" },
            { to: "/resources", label: "Resources" },
            { to: "/community", label: "Community" },
            { to: "/faqs", label: "FAQs" },
          ].map((item) => {
            const isActive =
              location.pathname === item.to ||
              (item.to === "/" && location.pathname === "/")
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative px-3 py-2 text-sm xl:text-base font-semibold transition-all duration-300
                  text-gray-300 font-sans rounded-lg
                  after:absolute after:left-1/2 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#D4AF37]
                  after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full hover:text-white
                  hover:bg-white/10 hover:shadow-lg
                  ${isActive ? "text-white after:w-full bg-white/10" : ""}`}
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 ml-auto"
          aria-label="Toggle mobile menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>``
      </div>

      {/* Mobile nav */}
      <div
        className={`lg:hidden bg-gradient-to-b from-[#1A2E4B] to-[#1E3A8A] border-t border-[#2F446D] transition-all duration-300 overflow-hidden backdrop-blur-sm ${
          isMobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-4 py-4 space-y-2">
          {[
            { to: "/", label: "Home" },
            { to: "/lawyers", label: "Get Expert Advice" },
            { to: "/resources", label: "Resources" },
            { to: "/community", label: "Community" },
            { to: "/faqs", label: "FAQs" },
          ].map((item) => {
            const isActive =
              location.pathname === item.to ||
              (item.to === "/" && location.pathname === "/")
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMobileMenu}
                className={`block px-4 py-3 text-base font-semibold transition-all duration-300 rounded-lg
                  text-gray-300 font-sans hover:bg-white/10 hover:text-white hover:translate-x-2
                  ${isActive ? "text-white bg-white/10 translate-x-2" : ""}`}
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
