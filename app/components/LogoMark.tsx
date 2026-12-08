// The Mind Interface Company brain mark. Source: public/logo-mark.svg.
export default function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo-mark.svg" alt="" aria-hidden="true" className={className} />
  );
}
