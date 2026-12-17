export default function SectionHeading({ title, subtitle, center = false }: { title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={`mb-8 ${center ? 'text-center' : ''}`}>
      <h2 className="text-2xl font-bold text-primary sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
      <div className={`mt-3 h-1 w-16 rounded bg-brand ${center ? 'mx-auto' : ''}`} />
    </div>
  );
}