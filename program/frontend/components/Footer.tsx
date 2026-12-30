'use client';
import { useSyncExternalStore } from 'react';
import { HOSPITAL, INSURANCES } from '@/lib/constants';

const subscribe = () => () => {};

export default function Footer() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(), // nilai di browser
    () => null,                     // nilai saat prerender di server
  );

  return (
    <footer className="mt-16 bg-primary-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h3 className="mb-3 text-lg font-bold">{HOSPITAL.name}</h3>
          <p className="text-sm text-white/80">{HOSPITAL.address}</p>
          <p className="mt-2 text-sm text-white/80">📞 {HOSPITAL.phone}</p>
          <p className="text-sm text-white/80">✉️ {HOSPITAL.email}</p>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-bold">Jam Layanan</h3>
          <p className="text-sm text-white/80">Poliklinik: {HOSPITAL.clinicHours}</p>
          <p className="text-sm text-white/80">IGD & Farmasi: 24 jam</p>
          <h4 className="mb-1 mt-4 font-semibold">Jam Besuk</h4>
          {HOSPITAL.visitHours.map((h) => (
            <p key={h} className="text-sm text-white/80">{h}</p>
          ))}
        </div>

        <div>
          <h3 className="mb-3 text-lg font-bold">Asuransi Rekanan</h3>
          <ul className="flex flex-wrap gap-2">
            {INSURANCES.map((i) => (
              <li key={i} className="rounded-full bg-white/10 px-3 py-1 text-xs">{i}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-xs text-white/70">
        © {year ?? ''} {HOSPITAL.name}. Proyek tugas akhir Pemrograman Web Berbasis Layanan.
      </div>
    </footer>
  );
}