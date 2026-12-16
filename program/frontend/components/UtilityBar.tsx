import { HOSPITAL } from '@/lib/constants';

export default function UtilityBar() {
  return (
    <div className="bg-primary-dark text-xs text-white sm:text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2">
        <p>
          🚨 IGD 24 Jam:{' '}
          <a href={`tel:${HOSPITAL.emergencyTel}`} className="font-bold underline">
            {HOSPITAL.emergencyPhone}
          </a>
        </p>
        <p className="hidden sm:block">🕒 Poliklinik: {HOSPITAL.clinicHours}</p>
        <p>📞 {HOSPITAL.phone}</p>
      </div>
    </div>
  );
}