"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/volunteering", label: "Volunteering" },
  { href: "/publications", label: "Publications" },
  { href: "/certifications", label: "Certifications" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const renderLinks = () =>
    links.map((link) => {
      const isActive = pathname === link.href;
      return (
        <Link
          key={link.href}
          href={link.href}
          className={`rounded-full px-4 py-2 text-sm font-medium transition hover:bg-slate-100 ${
            isActive ? "bg-slate-900 text-white hover:bg-slate-900" : "text-slate-600"
          }`}
          onClick={() => setOpen(false)}
        >
          {link.label}
        </Link>
      );
    });

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8 lg:px-12">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
          Abishek Rathnakumar
        </Link>
        <div className="hidden flex-wrap gap-2 lg:flex">{renderLinks()}</div>
        <button
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          Menu
        </button>
      </div>
      {open && <div className="flex flex-wrap gap-2 border-t border-slate-200 px-6 py-4 lg:hidden">{renderLinks()}</div>}
    </header>
  );
}
