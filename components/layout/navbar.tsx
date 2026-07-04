"use client"
import Link from "next/link"
import { HamburgerButton } from "../features/hamberger-button"
import { useState } from "react"
import MobileMenuPanel from "../features/mobile-menu-panel"

export type NavLinksType = {
  name: string,
  link: string
}

export default function NavBar() {

  const NAV_LINKS: NavLinksType[] = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Services", link: "/services" },
    // {name: "Skills", link: "/skills"},
    { name: "Projects", link: "/projects" },
    { name: "Contact", link: "/contact" }
  ]

  const [isOpen, setIsOpen] = useState<boolean>(false)

  return (
    <div className="relative bg-white border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        {/* Navbar Logo */}
        <Link
          href={"#"}
          className="text-lg font-bold tracking-tight text-slate-900"
        >
          ZieksQ
        </Link>

        <nav>
          {/* Navbar Links */}
          <ul
            aria-label="navigation-links-desktop"
            className="hidden md:flex md:items-center md:gap-8"
          >
            {NAV_LINKS.map((navLink, index) => (
              <li key={index}>
                <Link
                  href={navLink.link}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
                >
                  {navLink.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Hamburger Button - hidden on desktop */}
          <HamburgerButton
            isOpen={isOpen}
            setIsOpen={setIsOpen}
          />

        </nav>
      </div>

      {/* Mobile menu panel */}
      <MobileMenuPanel
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        navLinks={NAV_LINKS}
      />
    </div >
  )
}

