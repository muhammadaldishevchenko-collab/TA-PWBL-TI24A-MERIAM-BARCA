export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-gradient-to-r from-primary to-brand py-10 text-white">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-3xl font-bold">{title}</h1>
        {subtitle && <p className="mt-2 text-white/90">{subtitle}</p>}
      </div>
    </section>
  );
}