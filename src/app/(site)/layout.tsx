import { SiteHeader } from "@/components/site-header";
import { ContactLinks } from "@/components/contact-links";
import { getPosts } from "@/lib/writing";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site flex min-h-screen flex-col">
      <SiteHeader showWriting={getPosts().length > 0} />
      <main className="flex-1 pb-20 pt-14 sm:pt-20">{children}</main>
      <footer className="no-print border-t border-rule py-8 text-[0.9375rem]">
        <ContactLinks />
      </footer>
    </div>
  );
}
