import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import headerLine from "@/assets/figma-header-line.svg";
import headerCta from "@/assets/figma-header-cta.svg";
import headerLogo from "@/assets/figma-header-logo.svg";

const links = [
  { to: "/", label: "Start" },
  { to: "/about", label: "O mnie" },
  { to: "/programs", label: "Współpraca" },
  { to: "/transformations", label: "Metamorfozy & Opinie" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-black text-white">
      <div className="relative flex h-[63px] w-full items-center justify-between px-[23px]">
        <Link to="/" className="flex items-center gap-[15px]" aria-label="GosiaGains — strona główna">
          <img src={headerLogo} alt="" width={37} height={37} className="h-[37px] w-[37px] shrink-0" />
          <span className="font-montserrat text-[25px] font-medium leading-none tracking-[-0.02em] sm:text-[33px]">
            GosiaGains
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-montserrat text-[12px] font-medium leading-none text-white transition-opacity hover:opacity-70"
              activeProps={{ className: "opacity-70" }}
              activeOptions={{ exact: link.to === "/" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="relative ml-[-2px] flex h-[34px] w-[147px] items-center justify-center overflow-hidden rounded-full font-montserrat text-[12px] font-medium text-white"
          >
            <img src={headerCta} alt="" className="absolute inset-0 h-full w-full" />
            <span className="relative">Aplikuj o coaching</span>
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <img src={headerLine} alt="" className="absolute inset-x-0 bottom-0 h-px w-full" />
      </div>

      {open && (
        <nav className="border-b border-white bg-black px-[23px] pb-6 pt-3 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block border-b border-white/20 py-4 font-montserrat text-sm font-medium text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="relative mt-5 flex h-[42px] w-full items-center justify-center overflow-hidden rounded-full bg-[#CAA964] font-montserrat text-sm font-medium text-white"
          >
            Aplikuj o coaching
          </Link>
        </nav>
      )}
    </header>
  );
}
