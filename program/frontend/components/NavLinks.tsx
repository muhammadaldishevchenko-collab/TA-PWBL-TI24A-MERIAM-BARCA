'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/constants';

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {NAV_LINKS.map(({ href, label }) => {
        const active =
          href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium hover:text-primary ${
                active ? 'bg-primary/10 text-primary' : 'text-gray-700'
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}