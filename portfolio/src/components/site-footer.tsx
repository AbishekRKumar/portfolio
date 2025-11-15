import Link from "next/link";
import { contactInfo } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
        <div>
          <p className="font-semibold text-slate-900">Abishek Rathnakumar</p>
          <p className="text-slate-500">Chemistry undergraduate · Open University of Sri Lanka</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href={contactInfo.linkedin} className="hover:text-slate-900">
            LinkedIn
          </Link>
          <Link href={contactInfo.researchgate} className="hover:text-slate-900">
            ResearchGate
          </Link>
          <a href={`mailto:${contactInfo.email}`} className="hover:text-slate-900">
            Email
          </a>
        </div>
        <p className="text-xs text-slate-400">&copy; {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
