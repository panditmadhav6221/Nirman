import { PrismaClient } from "@prisma/client";
import { randomBytes, scrypt } from "node:crypto";
import { stat } from "node:fs/promises";
import path from "node:path";
import {
  fundingOpportunitySeeds,
  ideaOpportunitySeeds,
  leadershipSeeds,
  seedPages,
  templateResources,
} from "../src/content/seed-content";

const prisma = new PrismaClient();

function scryptAsync(
  password: string,
  salt: string,
  keylen: number,
  options: Record<string, unknown>,
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(
      password,
      salt,
      keylen,
      options as unknown as any,
      (err: NodeJS.ErrnoException | null, derivedKey: Buffer) => {
        if (err) reject(err);
        else resolve(derivedKey);
      },
    );
  });
}

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derived = await scryptAsync(password, salt, 64, {
    N: 16384,
    r: 8,
    p: 1,
    maxmem: 64 * 1024 * 1024,
  });
  return `scrypt$16384$8$1$${salt}$${derived.toString("hex")}`;
}

async function fileSize(publicPath: string): Promise<number | null> {
  try {
    const info = await stat(path.join(process.cwd(), "public", publicPath));
    return info.size;
  } catch {
    return null;
  }
}

async function main() {
  const now = new Date();

  await prisma.collegeProfile.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      name: "[College Name — Placeholder]",
      shortName: "[College]",
      description:
        "This website is a working resource centre prepared for institutional review. Approved college-specific details, logos and leadership information have not yet been supplied. All institutional references are placeholders until verified.",
      mission:
        "Mission statement pending approval. The Incubation Cell's approved mission will be published here after institutional sign-off.",
      vision:
        "Vision statement pending approval. The Incubation Cell's approved vision will be published here after institutional sign-off.",
      facilities:
        "Facilities information pending verification. Do not assume that a lab, maker space, office or other facility exists until it is officially confirmed.",
      mentorship:
        "Mentorship arrangements pending verification. Mentor names, affiliations and availability must be approved before publication.",
      activities:
        "Activities, programmes and achievements pending verification. No events or outcomes are claimed on this placeholder site.",
      contactEmail: "incubation@[college-domain].edu",
      contactPhone: "+91 [phone pending]",
      address: "[College address pending approval]",
      officialUrl: "",
      collegeLogo: "/brand/college-logo-placeholder.svg",
      cellLogo: "/brand/incubation-cell-logo-placeholder.svg",
      heroHeadline: "Where campus ideas become ventures.",
      heroDescription:
        "A practical resource centre for students and early founders: validate an idea, understand registration and discover funding pathways. Institutional messaging and programme details remain subject to approval.",
      contentNote:
        "Placeholder content pending institutional approval. No facilities, programmes, funding arrangements or leadership details are claimed.",
      updatedAt: now,
    },
  });

  for (const page of seedPages) {
    await prisma.contentPage.upsert({
      where: { slug: page.slug },
      update: {
        title: page.title,
        section: page.section,
        summary: page.summary,
        content: page.content,
        sourceUrl: page.sourceUrl ?? null,
        verificationNote:
          page.verificationNote ??
          "Published as general educational content. Institutional approval pending.",
      },
      create: {
        title: page.title,
        slug: page.slug,
        section: page.section,
        summary: page.summary,
        content: page.content,
        sourceUrl: page.sourceUrl ?? null,
        verificationNote:
          page.verificationNote ??
          "Published as general educational content. Institutional approval pending.",
        status: "PUBLISHED",
        publishedAt: now,
      },
    });
  }

  for (const resource of templateResources) {
    const size = await fileSize(resource.filePath);
    await prisma.resource.upsert({
      where: { slug: resource.slug },
      update: {
        title: resource.title,
        description: resource.description,
        category: resource.category,
        stage: resource.stage,
        filePath: size === null ? null : resource.filePath,
        owner: resource.owner,
        lastUpdatedAt: now,
      },
      create: {
        title: resource.title,
        slug: resource.slug,
        description: resource.description,
        category: resource.category,
        stage: resource.stage,
        filePath: size === null ? null : resource.filePath,
        owner: resource.owner,
        lastUpdatedAt: now,
        status: "PUBLISHED",
        publishedAt: now,
      },
    });
  }

  for (const opportunity of fundingOpportunitySeeds) {
    await prisma.opportunity.upsert({
      where: { slug: opportunity.slug },
      update: {
        isDemo: true,
        verificationStatus: "NEEDS_VERIFICATION",
        applicationStatus: opportunity.applicationStatus,
      },
      create: {
        title: opportunity.title,
        slug: opportunity.slug,
        summary: opportunity.summary,
        description: opportunity.description,
        organization: opportunity.organization,
        category: opportunity.category,
        stage: opportunity.stage,
        sector: opportunity.sector,
        eligibility: opportunity.eligibility,
        supportDetails: opportunity.supportDetails,
        amountNote: opportunity.amountNote,
        requiredDocuments:
          "Not applicable — demonstration record with no application process.",
        applicationSteps: opportunity.applicationSteps,
        applicationStatus: opportunity.applicationStatus,
        verificationStatus: "NEEDS_VERIFICATION",
        isDemo: true,
        reviewerNotes:
          "Seeded demonstration record. Replace with a verified opportunity or archive it before launch.",
        status: "PUBLISHED",
        publishedAt: now,
      },
    });
  }

  for (const opportunity of ideaOpportunitySeeds) {
    await prisma.ideaOpportunity.upsert({
      where: { slug: opportunity.slug },
      update: { isDemo: true, applicationStatus: opportunity.applicationStatus },
      create: {
        title: opportunity.title,
        slug: opportunity.slug,
        organizer: opportunity.organizer,
        description: opportunity.description,
        eligibility: opportunity.eligibility,
        applicationProcess: opportunity.applicationProcess,
        applicationStatus: opportunity.applicationStatus,
        lastVerifiedAt: null,
        isDemo: true,
        status: "PUBLISHED",
        publishedAt: now,
      },
    });
  }

  const leadershipCount = await prisma.leadershipProfile.count();
  if (leadershipCount === 0) {
    for (const leader of leadershipSeeds) {
      await prisma.leadershipProfile.create({
        data: { ...leader, isPublished: false },
      });
    }
  }

  const adminEmail = (process.env.ADMIN_SEED_EMAIL ?? "").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD ?? "";
  if (adminEmail && adminPassword) {
    const existing = await prisma.adminUser.findUnique({
      where: { email: adminEmail },
    });
    if (!existing) {
      await prisma.adminUser.create({
        data: {
          email: adminEmail,
          name: process.env.ADMIN_SEED_NAME ?? "Incubation Cell Administrator",
          passwordHash: await hashPassword(adminPassword),
          role: "ADMIN",
        },
      });
      console.log(`Created initial administrator: ${adminEmail}`);
    } else {
      console.log(`Administrator already exists: ${adminEmail}`);
    }
  } else {
    console.warn(
      "ADMIN_SEED_EMAIL / ADMIN_SEED_PASSWORD not set; no administrator was created.",
    );
  }

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
