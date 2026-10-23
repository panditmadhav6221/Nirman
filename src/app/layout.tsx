import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Incubation Cell | College Innovation & Startup Resource Centre",
    template: "%s | Incubation Cell",
  },
  description:
    "A practical resource centre for student founders: idea validation, business registration guidance and funding discovery. Placeholder content pending institutional approval.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
