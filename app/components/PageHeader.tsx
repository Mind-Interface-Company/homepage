export default function PageHeader({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="page pb-12 pt-16 md:pb-16 md:pt-24">
      <h1 className="max-w-4xl text-display">{title}</h1>
      <p className="mt-6 max-w-2xl text-body-l text-muted">{lead}</p>
    </div>
  );
}
