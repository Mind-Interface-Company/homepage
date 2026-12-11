import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[760px] px-5 pb-20 pt-12 md:px-8 md:pt-16">
        <h1 className="text-[40px] font-bold leading-[44px] tracking-[-0.025em]">{title}</h1>
        <p className="mt-3 text-sm text-muted">Last updated {updated}</p>
        <div className="post mt-8 [&_a]:underline [&_a]:underline-offset-4">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}
