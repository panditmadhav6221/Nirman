import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

type Props = {
  collegeName: string;
  shortName: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  officialUrl: string;
};

export function SiteFooter({
  collegeName,
  shortName,
  contactEmail,
  contactPhone,
  address,
  officialUrl,
}: Props) {
  return (
    <footer className="mt-auto border-t border-navy-800 bg-navy-950 text-navy-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl font-bold text-white">Incubation Cell</p>
            <p className="mt-1 text-sm font-semibold text-teal-300">{collegeName}</p>
            <p className="mt-3 text-sm leading-relaxed text-navy-300">
              A resource centre for idea validation, registration guidance and funding
              discovery. Institutional details remain subject to approval.
            </p>
            <p className="mt-4 inline-flex rounded border border-amber-500/40 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
              Placeholder branding — approved assets pending
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/about", label: "About the Incubation Cell" },
                { href: "/idea", label: "Idea Hub" },
                { href: "/registration", label: "Registration Hub" },
                { href: "/funding", label: "Funding Hub" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Practical resources
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/idea/validation", label: "Idea validation guide" },
                { href: "/idea/resources", label: "Templates & worksheets" },
                { href: "/registration/documents", label: "Document checklist" },
                { href: "/funding", label: "Search funding records" },
                { href: "/idea/submit", label: "Submit an idea" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Contact & policies
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <span className="break-all">{contactEmail}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <span>{contactPhone}</span>
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <span>{address}</span>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <Link href="/privacy" className="rounded hover:text-white hover:underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="rounded hover:text-white hover:underline">
                Terms & Disclaimer
              </Link>
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-1 rounded hover:text-white hover:underline"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Staff
              </Link>
            </div>
            {officialUrl && (
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 hover:text-white hover:underline"
              >
                Official college website
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-navy-800 pt-6 text-xs text-navy-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {shortName} Incubation Cell. All institutional
            names, logos and contact details are placeholders pending approval.
          </p>
          <p>Built as a working MVP. Content verification is an ongoing responsibility.</p>
        </div>
      </div>
    </footer>
  );
}
