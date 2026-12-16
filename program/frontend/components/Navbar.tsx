'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { HOSPITAL, NAV_LINKS } from '@/lib/constants';

export default function Navbar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3"
        aria-label="Navigasi utama"
      >
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xl font-bold text-white">
            +
          </span>
          <span className="text-lg font-bold text-primary">{HOSPITAL.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition hover:bg-surface hover:text-primary ${
                  isActive(l.href) ? 'text-primary' : 'text-gray-700'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Button asChild className="hidden rounded-full lg:inline-flex">
          <Link href="/booking">Booking Dokter</Link>
        </Button>
        {/* tombol menu mobile ditambahkan di F21 */}
      </nav>
    </header>
  );
}