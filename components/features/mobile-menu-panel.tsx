import { NavLinksType } from "@/constants/portfolio";
import Link from "next/link";

type Props = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  navLinks: NavLinksType[]
}

export default function MobileMenuPanel({
  isOpen,
  setIsOpen,
  navLinks,
}: Props) {
  return (
    <nav
      className={`overflow-hidden transition-[max-height] duration-300 ease-in-out md:hidden 
          ${isOpen ? "max-h-64" : "max-h-0"}`}
      aria-label="Navigation links for mobile"
    >
      <ul className="flex flex-col gap-1 border-t border-slate-200 px-4 py-3">
        {navLinks.map((navLink, index) => (
          <li key={index}>
            <Link
              href={navLink.link}
              onClick={() => setIsOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {navLink.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

