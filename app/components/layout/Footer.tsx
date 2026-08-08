import Link from "next/link";
import { ReactNode } from "react";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  logo?: ReactNode;
  description?: string;
  links?: FooterLink[];
  copyright?: string;
}

export default function Footer({
  logo,
  description,
  links = [],
  copyright = `© ${new Date().getFullYear()} TeoriBox. All rights reserved.`,
}: FooterProps) {
  return (
    <footer className="border-t border-[#394056] bg-[#252C3D]">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">

          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              {logo ?? (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-800 font-bold text-sky-300">
                    TB
                  </div>
                  <div className="text-2xl font-semibold text-sky-300">TeoriBox</div>
                </>
              )}
            </div>

            {description && (
              <p className="mt-4 text-sm leading-6 text-gray-400">
                {description}
              </p>
            )}

            <div className="mt-6 flex items-center gap-3">
              <input
                placeholder="Email"
                className="h-10 rounded-lg border border-[#394056] bg-[#2B3448] px-3 text-sm text-slate-200 outline-none"
              />
              <button className="h-10 rounded-lg bg-[#5B6CFF] px-4 text-sm font-semibold text-white">Contact →</button>
            </div>
          </div>

          <div className="flex flex-col items-start gap-6">
            {links.length > 0 && (
              <nav className="flex flex-col gap-2 text-sm text-gray-400">
                {links.map((link) => (
                  <Link key={`${link.label}-${link.href}`} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}

            <div className="text-sm text-gray-400">
              <Link href="#" className="mr-4">Terms & Conditions</Link>
              <Link href="#">Privacy Policy</Link>
            </div>
          </div>

        </div>

        <div className="mt-8 border-t border-[#394056] pt-6">

          <p className="text-center text-xs text-gray-500 md:text-left">
            {copyright}
          </p>

        </div>

      </div>
    </footer>
  );
}