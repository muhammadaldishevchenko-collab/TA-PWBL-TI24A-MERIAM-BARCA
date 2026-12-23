import PageHeader from '@/components/PageHeader';
import FacilityInfo from '@/components/layanan/FacilityInfo';
import ServiceRequestForm from '@/components/layanan/ServiceRequestForm';
import SectionHeading from '@/components/SectionHeading';

export default function LayananPage() {
  return (
    <>
      <PageHeader title="Layanan 24 Jam & Penunjang" subtitle="Siap melayani Anda setiap saat" />
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10">
        <FacilityInfo />
        <section className="mx-auto max-w-xl">
          <SectionHeading title="Ajukan Permintaan Layanan" subtitle="Konsultasi, home care, atau layanan penunjang" />
          <ServiceRequestForm />
        </section>
      </div>
    </>
  );
}