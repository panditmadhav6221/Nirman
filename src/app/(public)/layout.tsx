import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { getProfile } from "@/lib/public-data";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getProfile();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader
        collegeLogo={profile.collegeLogo}
        cellLogo={profile.cellLogo}
        collegeName={profile.name}
      />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter
        collegeName={profile.name}
        shortName={profile.shortName}
        contactEmail={profile.contactEmail}
        contactPhone={profile.contactPhone}
        address={profile.address}
        officialUrl={profile.officialUrl}
      />
    </>
  );
}
