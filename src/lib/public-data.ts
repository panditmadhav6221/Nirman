import "server-only";
import { prisma } from "@/lib/db";

export const fallbackProfile = {
  id: "main",
  name: "[College Name — Placeholder]",
  shortName: "[College]",
  description:
    "This website is a working resource centre prepared for institutional review. Approved college-specific details are pending.",
  mission: "Mission statement pending approval.",
  vision: "Vision statement pending approval.",
  facilities: "Facilities information pending verification.",
  mentorship: "Mentorship arrangements pending verification.",
  activities: "Activities and achievements pending verification.",
  contactEmail: "incubation@[college-domain].edu",
  contactPhone: "+91 [phone pending]",
  address: "[College address pending approval]",
  officialUrl: "",
  collegeLogo: "/brand/college-logo-placeholder.svg",
  cellLogo: "/brand/incubation-cell-logo-placeholder.svg",
  heroHeadline: "Where campus ideas become ventures.",
  heroDescription:
    "A practical resource centre for students and early founders: validate an idea, understand registration and discover funding pathways.",
  contentNote: "Placeholder content pending institutional approval.",
  updatedAt: new Date(),
};

export async function getProfile() {
  try {
    return (await prisma.collegeProfile.findUnique({ where: { id: "main" } })) ?? fallbackProfile;
  } catch {
    return fallbackProfile;
  }
}

export async function getPublishedLeadership() {
  return prisma.leadershipProfile.findMany({
    where: { isPublished: true },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });
}

export async function getPublishedPage(slug: string) {
  return prisma.contentPage.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
}

export async function getPublishedPages(section?: string) {
  return prisma.contentPage.findMany({
    where: { status: "PUBLISHED", ...(section ? { section } : {}) },
    orderBy: { title: "asc" },
  });
}

export async function getPublishedResources(filters?: {
  category?: string;
  stage?: string;
  q?: string;
}) {
  return prisma.resource.findMany({
    where: {
      status: "PUBLISHED",
      ...(filters?.category ? { category: filters.category } : {}),
      ...(filters?.stage ? { stage: filters.stage } : {}),
      ...(filters?.q
        ? {
            OR: [
              { title: { contains: filters.q } },
              { description: { contains: filters.q } },
            ],
          }
        : {}),
    },
    orderBy: [{ lastUpdatedAt: "desc" }, { title: "asc" }],
  });
}

export type FundingFilters = {
  q?: string;
  stage?: string;
  category?: string;
  sector?: string;
  status?: string;
  page?: number;
  pageSize?: number;
};

export async function getPublishedOpportunities(filters: FundingFilters = {}) {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.min(24, Math.max(1, filters.pageSize ?? 9));
  const where = {
    status: "PUBLISHED",
    ...(filters.stage ? { stage: filters.stage } : {}),
    ...(filters.category ? { category: filters.category } : {}),
    ...(filters.sector ? { sector: filters.sector } : {}),
    ...(filters.status ? { applicationStatus: filters.status } : {}),
    ...(filters.q
      ? {
          OR: [
            { title: { contains: filters.q } },
            { summary: { contains: filters.q } },
            { description: { contains: filters.q } },
            { organization: { contains: filters.q } },
          ],
        }
      : {}),
  };

  const [total, items] = await Promise.all([
    prisma.opportunity.count({ where }),
    prisma.opportunity.findMany({
      where,
      orderBy: [{ isDemo: "asc" }, { deadline: "asc" }, { updatedAt: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getPublishedOpportunity(slug: string) {
  return prisma.opportunity.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
}

export async function getPublishedIdeaOpportunities() {
  return prisma.ideaOpportunity.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ isDemo: "asc" }, { endDate: "asc" }, { updatedAt: "desc" }],
  });
}

export async function getFeaturedOpportunities(limit = 3) {
  return prisma.opportunity.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ isDemo: "asc" }, { updatedAt: "desc" }],
    take: limit,
  });
}

export async function getRelatedOpportunities(
  category: string,
  excludeId: string,
  limit = 3,
) {
  return prisma.opportunity.findMany({
    where: { status: "PUBLISHED", category, id: { not: excludeId } },
    orderBy: [{ isDemo: "asc" }, { updatedAt: "desc" }],
    take: limit,
  });
}

export async function getFundingPrepResources(limit = 4) {
  return prisma.resource.findMany({
    where: {
      status: "PUBLISHED",
      slug: { in: ["funding-readiness-checklist", "pitch-deck-outline", "basic-business-plan-template"] },
    },
    orderBy: { title: "asc" },
    take: limit,
  });
}

export async function getRelatedResources(slugs: string[], limit = 4) {
  return prisma.resource.findMany({
    where: { status: "PUBLISHED", slug: { in: slugs } },
    take: limit,
  });
}

export type SearchResult = {
  type: "Page" | "Guide" | "Template" | "Competition" | "Funding";
  title: string;
  description: string;
  href: string;
  meta?: string;
};

export async function searchPublicContent(rawQuery: string): Promise<SearchResult[]> {
  const q = rawQuery.trim().slice(0, 100);
  if (q.length < 2) return [];

  const [pages, resources, opportunities, ideaOpportunities] = await Promise.all([
    prisma.contentPage.findMany({
      where: {
        status: "PUBLISHED",
        OR: [
          { title: { contains: q } },
          { summary: { contains: q } },
          { content: { contains: q } },
        ],
      },
      take: 12,
    }),
    prisma.resource.findMany({
      where: {
        status: "PUBLISHED",
        OR: [
          { title: { contains: q } },
          { description: { contains: q } },
          { category: { contains: q } },
        ],
      },
      take: 10,
    }),
    prisma.opportunity.findMany({
      where: {
        status: "PUBLISHED",
        OR: [
          { title: { contains: q } },
          { summary: { contains: q } },
          { organization: { contains: q } },
          { sector: { contains: q } },
        ],
      },
      take: 10,
    }),
    prisma.ideaOpportunity.findMany({
      where: {
        status: "PUBLISHED",
        OR: [
          { title: { contains: q } },
          { description: { contains: q } },
          { organizer: { contains: q } },
        ],
      },
      take: 8,
    }),
  ]);

  const pageRoutes: Record<string, string> = {
    idea: "/idea",
    "idea-validation": "/idea/validation",
    "idea-resources": "/idea/resources",
    "idea-opportunities": "/idea/opportunities",
    registration: "/registration",
    "registration-structures": "/registration/structures",
    "registration-incorporation": "/registration/incorporation",
    "registration-dpiit-recognition": "/registration/dpiit-recognition",
    "registration-documents": "/registration/documents",
    funding: "/funding",
    privacy: "/privacy",
    terms: "/terms",
  };

  const results: SearchResult[] = [];

  for (const page of pages) {
    const section = page.section.toLowerCase();
    results.push({
      type:
        section === "idea" || section === "registration" || section === "funding"
          ? "Guide"
          : "Page",
      title: page.title,
      description: page.summary,
      href: pageRoutes[page.slug] ?? `/pages/${page.slug}`,
    });
  }
  for (const resource of resources) {
    results.push({
      type: "Template",
      title: resource.title,
      description: resource.description,
      href: "/idea/resources",
      meta: resource.category,
    });
  }
  for (const opportunity of opportunities) {
    results.push({
      type: "Funding",
      title: opportunity.title,
      description: opportunity.summary,
      href: `/funding/${opportunity.slug}`,
      meta: opportunity.isDemo ? "Demonstration record" : "Needs verification",
    });
  }
  for (const opportunity of ideaOpportunities) {
    results.push({
      type: "Competition",
      title: opportunity.title,
      description: opportunity.description.slice(0, 200),
      href: "/idea/opportunities",
      meta: opportunity.isDemo ? "Demonstration record" : "Needs verification",
    });
  }

  return results.slice(0, 30);
}

export async function getPublishedCustomPage(slug: string) {
  return prisma.contentPage.findFirst({
    where: { slug, status: "PUBLISHED", section: "CUSTOM" },
  });
}
