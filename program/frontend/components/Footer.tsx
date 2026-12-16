import { HOSPITAL, INSURANCES } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="mt-16 bg-primary-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h3 className="mb-3 text-lg font-bold">{HOSPITAL.name}</h3>
          <p className="text-sm text-white/80">{HOSPITAL.address}</p>
          <p className="mt-2 text-sm text-white/80">📞 {HOSPITAL.phone}</p>
          <p className="text-sm text-white/80">✉️ {HOSPITAL.email}</p>
        </div>
        {/* kolom jam (F23) */}
        {/* kolom asuransi (F24) */}
      </div>
      <div className="border-t border-white/20 py-4 text-center text-xs text-white/70">
        © {new Date().getFullYear()} {HOSPITAL.name}. Proyek tugas akhir Pemrograman Web Berbasis Layanan.
      </div>
    </footer>
  );
}