import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedPage } from "@/lib/public-data";

export const metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the Incubation Cell website and idea submission pilot.",
};

export default async function TermsPage() {
  const page = await getPublishedPage("terms");
  if (!page) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title={page.title}
        description={page.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Use" },
        ]}
        accent="teal"
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <article className="card-surface p-5 sm:p-8">
          <Markdown>{page.content}</Markdown>
          {page.verificationNote && (
            <p className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
              <strong>Verification note:</strong> {page.verificationNote}
            </p>
          )}
        </article>
        <div className="mt-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]} />
        </div>
      </div>
    </>
  );
}
