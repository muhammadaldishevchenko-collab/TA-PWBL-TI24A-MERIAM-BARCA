import SectionHeading from '@/components/SectionHeading';
import { INSURANCES } from '@/lib/constants';

export default function InsuranceBanner() {
  return (
    <section className="border-t bg-surface py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          title="Asuransi & Jaminan Kesehatan Rekanan"
          subtitle="Kami bekerja sama dengan berbagai asuransi dan BPJS Kesehatan untuk kemudahan administrasi Anda."
          center
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {INSURANCES.map((name) => (
            <div
              key={name}
              className="flex h-20 items-center justify-center rounded-xl border bg-white px-4 text-center font-semibold text-primary shadow-2xs"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}