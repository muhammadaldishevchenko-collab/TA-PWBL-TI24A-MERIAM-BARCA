'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { HOSPITAL, NAV_LINKS } from '@/lib/constants';
import NavLinks from '@/components/NavLinks';

function NavLinksFallback() {
  return (
    <ul className="hidden items-center gap-1 lg:flex" aria-hidden="true">
      {NAV_LINKS.map((l) => (
        <li key={l.href}>
          <span className="rounded-md px-3 py-2 text-sm font-medium text-gray-700">
            {l.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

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

        <Suspense fallback={<NavLinksFallback />}>
          <NavLinks />
        </Suspense>

        <Button asChild className="hidden rounded-full lg:inline-flex">
          <Link href="/booking">Booking Dokter</Link>
        </Button>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              aria-label="Buka menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Navigasi situs RS Husada
              </SheetDescription>
            </SheetHeader>
            <ul className="px-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-3 text-gray-700 hover:bg-surface"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}