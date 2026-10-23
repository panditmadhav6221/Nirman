export type SeedPage = {
  title: string;
  slug: string;
  section: string;
  summary: string;
  content: string;
  sourceUrl?: string;
  verificationNote?: string;
};

export const seedPages: SeedPage[] = [
  {
    title: "Idea Hub",
    slug: "idea",
    section: "IDEA",
    summary:
      "Move from a raw observation to a testable startup idea using structured validation, practical templates and curated opportunities.",
    content: `## Start with evidence, not enthusiasm

An idea becomes stronger when it is tested against real users, real constraints and real alternatives. The Idea Hub is a guided starting point for students and early founders who want to do that work carefully.

### What you will find here

- **Idea validation** — a step-by-step process for understanding a problem, the people who experience it and whether a solution is feasible.
- **Templates and resources** — practical worksheets for problem definition, customer discovery, business models and pitching.
- **Competitions and mentorship** — a directory of opportunities. Every listing should be checked against its official source before you apply.
- **Idea submission** — a secure way to share an idea with the Incubation Cell, if you choose to do so.

### A sensible first journey

1. Read the validation guide and write a one-sentence problem statement.
2. Speak to at least five people who experience the problem. Record what they actually do today.
3. Complete the Business Model Canvas at a rough, first-draft level.
4. Build the smallest prototype that can test your riskiest assumption.
5. Prepare a short pitch using the pitch deck outline.

> No guide can guarantee that an idea will succeed. Use this material to make better decisions and to document what you learn.`,
  },
  {
    title: "Idea Validation",
    slug: "idea-validation",
    section: "IDEA",
    summary:
      "A practical, evidence-first guide to identifying a real problem, understanding users and testing assumptions before building.",
    content: `## Validation is a process, not a verdict

Idea validation is the work of reducing uncertainty. You are not trying to prove that your idea is brilliant; you are trying to find out whether a meaningful group of people has a problem worth solving, and whether your proposed approach can work within real constraints.

### 1. Identify a real problem

Start with a problem you have observed, not a technology looking for a use. Write the problem without mentioning your solution.

A useful problem statement has four parts:

1. **Who** experiences the problem?
2. **What** are they trying to do?
3. **Where and when** does the difficulty occur?
4. **Why does it matter** to them?

**Example:** "Second-year hostel students often miss the canteen's limited dinner window after evening labs, and end up skipping dinner or ordering expensive delivery."

This is an observation to test, not a confirmed market.

### 2. Understand your target users

Avoid defining users as "everyone". Begin with one narrow segment that you can actually reach. Describe their context: goals, constraints, current habits, decision-making power and willingness to change.

Separate:

- **Users** — people who experience the problem.
- **Buyers** — people who pay, if they are different.
- **Influencers** — people whose approval affects adoption.

### 3. Conduct customer discovery

Talk to real people. Ask about past behaviour and specific events rather than hypothetical enthusiasm.

**Prefer questions like:**

- "Tell me about the last time this happened."
- "What did you do next?"
- "What was the most frustrating part?"
- "What have you already tried? What did it cost you?"
- "Who else is involved when you make this decision?"

**Avoid questions like:**

- "Would you use an app that solves this?" — almost everyone says yes.
- "Don't you think this is a big problem?" — this leads the witness.
- "How much would you pay?" before understanding the problem.

Record exact quotes. Note who you spoke to and what you did not hear. A small, honest sample is more useful than a large, biased one. Be careful about generalising from friends, classmates or a single department.

### 4. Research alternatives and competitors

Your competition includes the status quo. A user may solve the problem with a spreadsheet, a WhatsApp group, a manual workaround or simply doing nothing.

Map:

- Direct alternatives that solve the same problem.
- Indirect alternatives that solve part of it.
- The current workaround and its hidden costs.
- Why existing options are insufficient — or why they are good enough.

Do not assume that "no direct competitor" means "no competition". It often means the market is unproven or the problem is not painful enough.

### 5. Assess feasibility

Test the idea against four kinds of feasibility:

- **Technical:** Can it be built with available skills, data and infrastructure? What is unproven?
- **Operational:** Who runs it day to day? What happens when demand spikes or a partner fails?
- **Legal and regulatory:** Are there licences, privacy obligations, safety requirements or restricted activities?
- **Financial:** What does it cost to deliver one unit or one month of service? What must be true for it to become sustainable?

You do not need perfect answers at this stage. You need a list of assumptions that could stop the venture.

### 6. Develop a prototype or MVP

An MVP is the smallest version that lets you test the riskiest assumption with real users. It is not a rough version of the final product built without user contact.

Choose the lightest format that produces useful evidence:

- A landing page with a clear promise and a measurable action.
- A concierge service run manually behind the scenes.
- A clickable prototype for testing workflow comprehension.
- A small pilot with one department, hostel or partner.

Define in advance what you will measure: completion rate, time saved, repeat use, pre-orders, qualified leads or a specific behavioural change.

### 7. Test assumptions

Write assumptions explicitly and rank them by **importance × uncertainty**.

Examples:

- "At least 30% of hostel students would pre-order dinner by 4 pm."
- "The canteen can prepare a limited menu without raising per-meal cost."
- "Users will return at least twice in the first two weeks."
- "A campus delivery partner can operate within the approved rules."

For each assumption, design a small experiment with a decision rule: what result would make you continue, change direction or stop?

### 8. Collect and synthesise feedback

Separate what users **say** from what they **do**. Look for patterns across interviews, but also record contradictions. Avoid counting only supportive feedback.

A simple synthesis format:

- What we heard repeatedly.
- What surprised us.
- What we could not confirm.
- What we will test next.

### 9. Refine the business model

Use the Business Model Canvas to connect customer segments, value proposition, channels, relationships, revenue and costs. Keep it provisional. Update it when evidence changes.

Ask:

- Who has the problem most acutely?
- What is the smallest viable offer?
- How will users find and adopt it?
- What is the cost of acquiring and serving a user?
- Which partner or approval is essential?
- What could make the model break at scale?

### 10. Decide the next step

End each validation cycle with one of four decisions:

1. **Continue** and test the next riskiest assumption.
2. **Pivot** the user, problem or solution while keeping what you learned.
3. **Pause** and gather missing expertise or approvals.
4. **Stop** — a legitimate outcome that saves time and money.

### Common failure modes

- Building before speaking to users.
- Treating encouragement as demand.
- Surveying only friends.
- Ignoring the cost of the current workaround.
- Assuming a large market means an accessible market.
- Skipping legal, safety or privacy constraints.
- Confusing a demo with a business.

> This guide is educational. It does not guarantee success, funding or eligibility for any programme.`,
  },
  {
    title: "Templates & Resources",
    slug: "idea-resources",
    section: "IDEA",
    summary:
      "Download practical templates for problem definition, customer discovery, business models, prototyping and pitching.",
    content: `## Use the lightest tool for the decision

These resources are starting points, not prescriptions. Download a template, make a copy and adapt it to your context. Where a template appears here without an approved institutional owner, treat it as a draft working document.

### How to use these resources

- Start with the problem statement and customer discovery question bank.
- Use the Business Model Canvas once you have initial evidence.
- Use the MVP checklist before committing to build.
- Use the pitch deck outline when you have something real to show.

Each resource card displays its category, stage, owner and last-updated date. A download is shown only when the file is actually available.`,
  },
  {
    title: "Competitions & Mentorship",
    slug: "idea-opportunities",
    section: "IDEA",
    summary:
      "Browse competitions, mentorship programmes and campus innovation opportunities. Always verify details at the official source.",
    content: `## Opportunities are listed only when they can be verified

This directory is intended for competitions, mentorship programmes and structured innovation opportunities relevant to student founders.

### Verification rules

- A listing is not an endorsement.
- Dates, eligibility and application links must come from the organiser's official page.
- Records marked **Needs verification** must not be treated as open or current.
- Demonstration records exist only to test the interface and are clearly labelled.

If you find a broken or out-of-date link, report it to the Incubation Cell so the record can be reviewed.`,
  },
  {
    title: "Registration Hub",
    slug: "registration",
    section: "REGISTRATION",
    summary:
      "Understand business structures, incorporation, Startup India recognition and the documents you may need.",
    content: `## Registration is a legal step, not a growth strategy

Choosing a legal structure affects liability, ownership, taxation, compliance and fundraising. The right choice depends on your team, activity and plans.

### Use this hub to prepare

- Compare basic features of common business structures.
- Understand the broad incorporation journey in India.
- Learn what DPIIT Startup India recognition is — and what it does not guarantee.
- Build a document checklist before speaking to a professional.

### Important

Requirements and fees change. Always verify current rules on the official portals:

- **Ministry of Corporate Affairs (MCA):** [mca.gov.in](https://www.mca.gov.in/)
- **Startup India:** [startupindia.gov.in](https://www.startupindia.gov.in/)

This material is an educational overview, not legal, tax or financial advice. Seek a qualified professional for your specific situation.`,
  },
  {
    title: "Business Structures",
    slug: "registration-structures",
    section: "REGISTRATION",
    summary:
      "An introductory comparison of proprietorship, partnership, LLP and private limited company in the Indian context.",
    content: `## There is no universally best structure

The appropriate structure depends on liability, ownership, fundraising plans, compliance capacity and the nature of the activity. The notes below are introductory and may not reflect every recent legal change.

### Sole proprietorship

**Basic idea:** One individual owns and runs the business. It is not a separate legal entity in the way a company is.

- **Ownership:** One person.
- **Liability:** The owner is generally personally responsible for business obligations.
- **Compliance:** Relatively light, but registrations and tax obligations still apply.
- **Possible fit:** Very early experiments, low-risk local services or solo consulting.
- **Watch out for:** Fundraising, transferring ownership and separating personal from business risk.

### Partnership

**Basic idea:** Two or more people carry on business together under a partnership agreement. A registered partnership firm is governed by the Indian Partnership Act, 1932.

- **Ownership:** Partners, as defined in the agreement.
- **Liability:** Partners may be jointly and severally liable.
- **Compliance:** Partnership deed, registration where applicable, tax and other registrations.
- **Possible fit:** Small professional or family businesses with clear, trusted partners.
- **Watch out for:** Dispute resolution, exit terms and personal liability.

### Limited Liability Partnership (LLP)

**Basic idea:** A body corporate with partners whose liability is generally limited to their agreed contribution, subject to law. At least two partners are required.

- **Ownership:** Partners.
- **Liability:** Generally limited, except for a partner's own wrongful acts.
- **Compliance:** Registrar filings, annual statements and tax obligations.
- **Possible fit:** Professional services and small teams wanting limited liability without a full company structure.
- **Watch out for:** Some investors prefer companies; check fundraising implications.

### Private Limited Company

**Basic idea:** A separate legal entity owned by shareholders, managed by directors. Common for startups seeking external equity investment.

- **Ownership:** Shareholders.
- **Liability:** Generally limited to unpaid share capital, subject to law.
- **Compliance:** Incorporation, statutory registers, board processes, annual filings and audit requirements.
- **Possible fit:** Ventures intending to raise equity, issue employee stock options or scale with a formal governance structure.
- **Watch out for:** Ongoing compliance cost and governance responsibilities.

### Questions worth discussing with a professional

- Who will own the venture, and how will decisions be made?
- Will you raise external equity, take loans, or stay bootstrapped?
- What risks could affect personal assets?
- How will new team members join or leave?
- Which registrations and taxes apply to your activity and location?
- What compliance can your team realistically maintain?

> This comparison is not legal or tax advice, and it is not exhaustive. Confirm current requirements with the MCA, a qualified professional and the relevant tax authorities.`,
    sourceUrl: "https://www.mca.gov.in/",
    verificationNote:
      "General orientation only. Map to current MCA guidance with a qualified professional before acting.",
  },
  {
    title: "Incorporation Guide",
    slug: "registration-incorporation",
    section: "REGISTRATION",
    summary:
      "A step-by-step orientation to incorporating a company in India, with links to official sources.",
    content: `## The incorporation journey at a glance

The exact process depends on the legal structure you choose. The steps below describe a typical private limited company incorporation journey using MCA's online system. Always confirm the current process, forms and fees on the official MCA portal.

### 1. Understand your business model and ownership

Before filing anything, clarify:

- What the venture will do and where it will operate.
- Who the founders and shareholders are.
- How equity and decision-making will be divided.
- Who will be directors, and whether they meet current eligibility requirements.
- How the venture will be funded initially.

Document founder expectations. Oral agreements become expensive disputes later.

### 2. Choose an appropriate legal structure

Read the [business structures comparison](/registration/structures). Consider liability, investment plans, compliance capacity and tax implications with a qualified professional.

### 3. Check current official requirements

Rules, forms and fees change. Check:

- [Ministry of Corporate Affairs](https://www.mca.gov.in/)
- [Startup India](https://www.startupindia.gov.in/)

Do not rely on a blog post, an old checklist or this page for current fees and filing requirements.

### 4. Prepare applicable information and documents

Typical requirements may include identity and address proof for directors and subscribers, photographs, registered office proof, a digital signature certificate, and details for name reservation. The [document checklist](/registration/documents) lists common items and caveats.

### 5. Follow the official registration process

At a high level, an MCA incorporation may involve:

1. Reserving a company name.
2. Preparing the memorandum and articles of association.
3. Filing incorporation and related forms.
4. Obtaining a certificate of incorporation and tax registrations as applicable.
5. Completing post-incorporation requirements.

The official MCA portal is the source of truth for the forms and sequence. Names such as SPICe+ and AGILE-PRO are used in MCA's process; details may change.

### 6. Understand post-registration compliance

Incorporate is the beginning, not the end. Depending on the entity, obligations can include:

- Maintaining statutory registers and minutes.
- Board and shareholder processes.
- Annual filings and financial statements.
- Audit requirements.
- Tax registrations and periodic returns.
- Event-based filings such as changes in directors or capital.

### 7. Separate recognition from incorporation

A certificate of incorporation is not Startup India (DPIIT) recognition, and neither is a guarantee of funding or tax benefits. Read the [DPIIT recognition guide](/registration/dpiit-recognition).

> This is an educational orientation, not legal or tax advice. Use the official portals and engage qualified professionals for your filing.`,
    sourceUrl: "https://www.mca.gov.in/",
    verificationNote:
      "Procedure names and requirements must be re-checked on the MCA portal before publishing or acting.",
  },
  {
    title: "DPIIT Startup Recognition",
    slug: "registration-dpiit-recognition",
    section: "REGISTRATION",
    summary:
      "What Startup India / DPIIT recognition means, the typical eligibility themes, and the limits of that recognition.",
    content: `## What DPIIT recognition is

Startup India recognition is an acknowledgment granted by the Department for Promotion of Industry and Internal Trade (DPIIT) to eligible entities under the Startup India initiative. It is separate from company incorporation and from any funding decision.

### Why entities seek recognition

Recognition may open access to certain government programmes, exemptions or benefits, subject to the rules of each scheme. Never assume that recognition automatically grants funding, a tax exemption, a government contract or incubation support.

### Typical eligibility themes

At a general level, DPIIT recognition has commonly looked at factors such as:

- The entity type (for example, a private limited company, LLP or registered partnership firm).
- Age since incorporation.
- Annual turnover thresholds.
- Whether the entity is working towards innovation, development or improvement of products, processes or services with a scalable business model.
- Whether it was formed by splitting up or reconstructing an existing business.

**These are summaries, not the current legal criteria.** Thresholds and conditions change. Verify the current eligibility criteria, definitions and exclusions on the official Startup India portal before applying.

### Information and documentation

Be prepared to provide accurate information about the entity, its founders, its innovation and its business model. The official application may request supporting documents or declarations. Do not submit fabricated claims, projections or certificates.

### Application steps in outline

1. Read the current eligibility and application guidance on [Startup India](https://www.startupindia.gov.in/).
2. Create or use the appropriate account on the official portal.
3. Complete the recognition application with accurate entity details.
4. Upload only the documents requested by the current process.
5. Track the application through official channels.
6. Respond honestly to any clarification request.

### What recognition does not mean

- It does not guarantee investment, grants or customers.
- It does not replace incorporation, tax registration or sector approvals.
- It does not make an ineligible activity eligible.
- It does not automatically confer every benefit published under Startup India; each scheme has its own terms.

### Verification

Before publishing detailed claims or advising students, confirm current criteria and process on Startup India and any linked official notification. The Incubation Cell should record the source URL and last-verified date for this page.

> This page is an educational overview, not legal, tax or financial advice.`,
    sourceUrl: "https://www.startupindia.gov.in/",
    verificationNote:
      "Eligibility criteria and benefits change. Re-verify against Startup India before relying on this page.",
  },
  {
    title: "Document Checklist",
    slug: "registration-documents",
    section: "REGISTRATION",
    summary:
      "A caveated checklist of documents commonly requested for incorporation and startup recognition preparations.",
    content: `## Prepare documents, not assumptions

Requirements differ by legal structure, applicant type and the specific application. The checklist below is a preparation aid, not a definitive filing list.

### How to use it

- Select items you believe apply to your situation.
- Confirm every item against the current official checklist.
- Do not upload sensitive documents to unofficial websites.
- Ask a qualified professional before sharing personal identity documents.

The interactive checklist on this page is stored only in your browser for this session; the Incubation Cell does not receive it.`,
  },
  {
    title: "Funding Hub",
    slug: "funding",
    section: "FUNDING",
    summary:
      "Search and filter funding opportunities, incubation support and preparation resources. Verify every record at its official source.",
    content: `## Find support without exaggerating what exists

The Funding Hub is a directory of funding-related opportunities. Each record includes its source, verification state and last-verified date when available.

### How to use the directory

1. Filter by stage, funding type, sector and application status.
2. Open an opportunity to review eligibility, support details and the official source.
3. Check the official website before preparing an application.
4. Use the preparation resources to organise your materials.

### Important accuracy rules

- **Needs verification** means the record has not been confirmed as current. Do not treat it as open.
- A deadline that has not passed does not prove that a programme is accepting applications. Official status can change independently.
- Demonstration records are labelled and are not live opportunities.
- The Incubation Cell does not guarantee funding, eligibility or selection.

If a record is inaccurate, report it through the contact page so it can be reviewed.`,
  },
  {
    title: "Privacy Policy",
    slug: "privacy",
    section: "LEGAL",
    summary:
      "How this website handles information, including idea submissions, uploaded files, administrator accounts and basic server logs.",
    content: `## Privacy Policy

**Status:** Draft for institutional review. This policy must be reviewed and approved by the college's authorised office before the site is presented as an official service.

### 1. Scope

This policy describes how this Incubation Cell website handles personal information. It applies to visitors, users who submit an idea, and authorised administrators.

### 2. Information we collect

- **Idea submissions:** name, email address, department, academic year, idea title, problem statement, proposed solution, target users, and an optional pitch deck file.
- **Administrator accounts:** name, email address, role, password hash and login timestamps. Passwords are stored only as salted hashes and are never stored in plain text.
- **Technical information:** standard server logs and security information may be recorded by the hosting provider. The site does not currently include advertising trackers or third-party analytics.

Do not submit unnecessary sensitive personal information about yourself or others. If your idea involves personal data, describe the data category rather than including real personal records.

### 3. Why we use it

- To review and respond to idea submissions, where that workflow is approved.
- To administer the website, manage content and maintain security.
- To keep audit records of important administrative actions.
- To comply with applicable legal obligations.

### 4. Legal basis and consent

Where required, consent is obtained through the submission form. You should not submit an idea if you do not agree to this policy. The college must confirm the applicable legal basis before launch.

### 5. Access to submissions

Idea submissions are not published. Access is restricted to authorised Incubation Cell administrators. Uploaded pitch decks are stored outside the public web directory and are served only through an authorised review route.

### 6. Retention

Retention periods are **pending institutional approval**. As a working default, submissions should be reviewed periodically and deleted or anonymised when no longer needed for the approved purpose. Administrators should not retain personal data indefinitely.

### 7. Sharing

The site does not sell personal information. Information may be shared with service providers strictly for hosting, security or maintenance, or where required by law. Those arrangements must be documented before launch.

### 8. Security

Measures include hashed passwords, HTTP-only session cookies, server-side authorisation, input validation, restricted file storage and audit logging. No system is completely secure; report suspected issues to the Incubation Cell.

### 9. Your choices

Subject to applicable law and institutional policy, you may ask to access, correct or delete your submission. Contact details are **pending verification** and must be supplied before launch.

### 10. Changes

This policy may be updated as the Incubation Cell's processes are approved. The revised date should be displayed when the policy changes.`,
  },
  {
    title: "Terms and Disclaimer",
    slug: "terms",
    section: "LEGAL",
    summary:
      "Terms of use, educational disclaimer, external link policy and limitations for this Incubation Cell website.",
    content: `## Terms of Use and Website Disclaimer

**Status:** Draft for institutional review. This document must be approved by the college's authorised office before launch.

### 1. Educational purpose

This website provides general educational information about entrepreneurship, business registration and funding. It is not legal, tax, accounting, investment or financial advice. It does not create a client, advisory or fiduciary relationship.

### 2. No guarantee

The Incubation Cell does not guarantee that any idea will succeed, that an application will be accepted, that funding will be granted, or that a listed opportunity is open, current or suitable. Decisions about registration and funding should be made with qualified professionals and confirmed on official portals.

### 3. Accuracy and third-party information

We aim to record sources and verification dates, but government schemes, fees, deadlines and eligibility rules change. Records marked **Needs verification**, **Draft**, or **Demonstration** must not be relied upon as current offers.

### 4. External links

Links to third-party websites are provided for reference. We do not control those websites, their content, availability or privacy practices. Following an external link is at your own risk. Report broken or misleading links so they can be reviewed.

### 5. Idea submissions

Submitting an idea does not create a confidential relationship, guarantee review, grant intellectual property protection or obligate the Incubation Cell to provide support. Do not submit information you are not authorised to share. Where a submission workflow is operated as a pilot, this will be clearly indicated on the form.

### 6. Acceptable use

Do not attempt to access administrative areas without authorisation, upload malicious files, interfere with the site, scrape private data, or submit unlawful, misleading or abusive content.

### 7. Intellectual property

Site design, original guides and templates are provided for educational use. College names, logos, photographs and brand assets remain subject to institutional approval and may not be used without permission.

### 8. Limitation of liability

To the extent permitted by law, the college and Incubation Cell are not liable for losses arising from reliance on general information, third-party links or programme decisions. Nothing in these terms excludes liability that cannot lawfully be excluded.

### 9. Changes

These terms may be revised. Continued use after an update constitutes acceptance of the revised terms.

### 10. Contact

Contact details for formal notices are **pending verification** and must be added before launch.`,
  },
];

export const templateResources = [
  {
    title: "Business Model Canvas",
    slug: "business-model-canvas",
    description:
      "A nine-block canvas to map customer segments, value proposition, channels, relationships, revenue, key resources, activities, partners and costs. Includes prompts and a worked campus example.",
    category: "TEMPLATE",
    stage: "VALIDATION",
    filePath: "/resources/templates/business-model-canvas.md",
    owner: "Incubation Cell — draft template",
  },
  {
    title: "Problem Statement Template",
    slug: "problem-statement-template",
    description:
      "A one-page template for writing a specific, testable problem statement without jumping to a solution.",
    category: "TEMPLATE",
    stage: "IDEA",
    filePath: "/resources/templates/problem-statement-template.md",
    owner: "Incubation Cell — draft template",
  },
  {
    title: "Customer Discovery Question Bank",
    slug: "customer-discovery-question-bank",
    description:
      "Interview questions organised by stage, with guidance on avoiding leading questions and recording evidence.",
    category: "WORKSHEET",
    stage: "VALIDATION",
    filePath: "/resources/templates/customer-discovery-questions.md",
    owner: "Incubation Cell — draft template",
  },
  {
    title: "Pitch Deck Outline",
    slug: "pitch-deck-outline",
    description:
      "A concise slide-by-slide outline covering problem, insight, solution, evidence, market, model, competition, team, ask and next steps.",
    category: "TEMPLATE",
    stage: "EARLY",
    filePath: "/resources/templates/pitch-deck-outline.md",
    owner: "Incubation Cell — draft template",
  },
  {
    title: "Prototype and MVP Planning Checklist",
    slug: "prototype-mvp-checklist",
    description:
      "A checklist to define the riskiest assumption, choose the lightest prototype, set measures and decide what happens after the test.",
    category: "CHECKLIST",
    stage: "VALIDATION",
    filePath: "/resources/templates/mvp-planning-checklist.md",
    owner: "Incubation Cell — draft template",
  },
  {
    title: "Basic Business Plan Template",
    slug: "basic-business-plan-template",
    description:
      "A practical outline for describing the problem, solution, market, operations, team, financial assumptions, risks and milestones.",
    category: "TEMPLATE",
    stage: "EARLY",
    filePath: "/resources/templates/business-plan-template.md",
    owner: "Incubation Cell — draft template",
  },
  {
    title: "Funding Application Readiness Checklist",
    slug: "funding-readiness-checklist",
    description:
      "Prepare your organisation details, evidence, budget, documents and verification links before applying for a funding programme.",
    category: "CHECKLIST",
    stage: "EARLY",
    filePath: "/resources/templates/funding-readiness-checklist.md",
    owner: "Incubation Cell — draft template",
  },
  {
    title: "Startup Registration Preparation Checklist",
    slug: "startup-registration-preparation",
    description:
      "A caveated checklist for preparing incorporation and DPIIT recognition information. Confirm every item against official sources.",
    category: "CHECKLIST",
    stage: "IDEA",
    filePath: "/resources/templates/registration-preparation-checklist.md",
    owner: "Incubation Cell — draft template",
  },
];

export const ideaOpportunitySeeds = [
  {
    title: "Demonstration Record — Campus Innovation Challenge (Unverified)",
    slug: "demo-campus-innovation-challenge",
    organizer: "Organiser to be confirmed",
    description:
      "This is a clearly labelled demonstration record used to test the competitions directory. It is not a real competition and does not represent an announced campus programme. A verified listing would include the official organiser, eligibility, application process and dates.",
    eligibility: "Not applicable — demonstration record. Real eligibility will be published only after verification.",
    applicationProcess:
      "No application is open for this demonstration record. Do not submit any material based on it.",
    applicationStatus: "NEEDS_VERIFICATION",
    isDemo: true,
  },
  {
    title: "Demonstration Record — Student Mentorship Programme (Unverified)",
    slug: "demo-student-mentorship-programme",
    organizer: "Organiser to be confirmed",
    description:
      "This is a clearly labelled demonstration record for a hypothetical mentorship listing. It is not an active programme. Verified records would state the mentor pool, format, commitment and official application route.",
    eligibility: "Not applicable — demonstration record.",
    applicationProcess:
      "No mentorship application is open for this demonstration record.",
    applicationStatus: "NEEDS_VERIFICATION",
    isDemo: true,
  },
  {
    title: "Demonstration Record — National Startup Competition (Unverified)",
    slug: "demo-national-startup-competition",
    organizer: "Organiser to be confirmed",
    description:
      "This is a clearly labelled demonstration record for a national competition layout. It is not an official notice. A verified record would link to the official organiser page and show confirmed dates.",
    eligibility: "Not applicable — demonstration record.",
    applicationProcess:
      "No application is open for this demonstration record. Always use the official organiser website.",
    applicationStatus: "NEEDS_VERIFICATION",
    isDemo: true,
  },
];

export const fundingOpportunitySeeds = [
  {
    title: "Demonstration Record — Government Grant Directory Entry",
    slug: "demo-government-grant",
    summary:
      "A demonstration record showing how a government grant listing would appear. Not a live scheme.",
    description:
      "This record exists solely to demonstrate the funding directory and detail-page layout. It is not an announcement of a real grant, does not describe an actual government programme, and must not be used to prepare or submit an application. Real records will be published only after their source, eligibility and official application route are verified.",
    organization: "Sponsoring organisation pending verification",
    category: "GOVERNMENT_GRANT",
    stage: "EARLY",
    sector: "GENERAL",
    eligibility:
      "Not applicable. This is a demonstration record and there is no eligible applicant category.",
    supportDetails:
      "Support amount, instruments and duration are not stated because this is not a verified programme.",
    amountNote: "Not stated — demonstration record",
    applicationSteps:
      "No application steps are available. Do not submit an application based on this record.",
    applicationStatus: "NEEDS_VERIFICATION",
    isDemo: true,
  },
  {
    title: "Demonstration Record — Seed Support Programme",
    slug: "demo-seed-support",
    summary:
      "A demonstration record for a seed-stage support listing. Not an active programme.",
    description:
      "This demonstration record illustrates how seed funding and incubation support could be listed. It is not a real opportunity. No funding amount, deadline or selection process is claimed. Verified entries will show a source URL and last-verified date.",
    organization: "Sponsoring organisation pending verification",
    category: "SEED_FUNDING",
    stage: "VALIDATION",
    sector: "GENERAL",
    eligibility:
      "Not applicable — demonstration record. Do not rely on this for eligibility guidance.",
    supportDetails:
      "Support structure is not stated. This is a layout demonstration only.",
    amountNote: "Not stated — demonstration record",
    applicationSteps:
      "No application steps are available for this demonstration record.",
    applicationStatus: "NEEDS_VERIFICATION",
    isDemo: true,
  },
  {
    title: "Demonstration Record — Investor Readiness Series",
    slug: "demo-investor-readiness",
    summary:
      "A demonstration record for an investor-readiness listing. Not an actual programme or offer.",
    description:
      "This record demonstrates how an investor or equity-related opportunity might be presented. It is not an offer of investment, does not describe real terms, and should not be treated as investment advice. No securities are being offered.",
    organization: "Organisation pending verification",
    category: "INVESTOR",
    stage: "GROWTH",
    sector: "TECHNOLOGY",
    eligibility:
      "Not applicable — demonstration record. This is not an investment offer.",
    supportDetails:
      "No investment terms, valuations, amounts or commitments are represented.",
    amountNote: "Not applicable — demonstration record",
    applicationSteps:
      "Do not contact anyone or submit materials based on this demonstration record.",
    applicationStatus: "NEEDS_VERIFICATION",
    isDemo: true,
  },
  {
    title: "Demonstration Record — Agriculture Innovation Support",
    slug: "demo-agritech-support",
    summary:
      "A demonstration record for a sector-specific agriculture listing. Not a live scheme.",
    description:
      "This demonstration record shows how sector-specific support might appear in the directory. The sector label is illustrative only. It is not a real programme, and no eligibility, amount or deadline is claimed.",
    organization: "Sponsoring organisation pending verification",
    category: "SECTOR_SUPPORT",
    stage: "EARLY",
    sector: "AGRICULTURE",
    eligibility: "Not applicable — demonstration record.",
    supportDetails:
      "Sector support details are not stated because no verified programme is represented.",
    amountNote: "Not stated — demonstration record",
    applicationSteps:
      "No application is open for this demonstration record.",
    applicationStatus: "NEEDS_VERIFICATION",
    isDemo: true,
  },
  {
    title: "Demonstration Record — Clean Energy Challenge",
    slug: "demo-clean-energy",
    summary:
      "A demonstration record for a clean-energy challenge layout. Not an announced challenge.",
    description:
      "This record demonstrates how a sector-specific challenge could be listed. It is not an actual challenge, has no organisers, dates or prizes, and must not be cited as an opportunity.",
    organization: "Organising body pending verification",
    category: "SECTOR_SUPPORT",
    stage: "IDEA",
    sector: "CLEANTECH",
    eligibility: "Not applicable — demonstration record.",
    supportDetails:
      "No prize, grant or support amount is stated because none is confirmed.",
    amountNote: "Not stated — demonstration record",
    applicationSteps:
      "No application is open for this demonstration record.",
    applicationStatus: "NEEDS_VERIFICATION",
    isDemo: true,
  },
];

export const leadershipSeeds = [
  {
    name: "[Approved name pending]",
    designation: "Leadership designation pending approval",
    biography:
      "Placeholder profile used to test the leadership card layout. This profile is unpublished and must be replaced with approved institutional information before it can appear publicly.",
    displayOrder: 1,
  },
];
