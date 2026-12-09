# Skill evidence: decisions

Ryan's answers (2026-12-02 to 2026-12-09) to the questions in [`skill-evidence-proposal.md`](skill-evidence-proposal.md), which shows each skill's "Used at" list on the Skills page and feeds Fit Check. The proposal's per-job **Named** and **Implied** lists are approved as written; everything below adjusts or adds to them. Applying this means editing `data/resume.yaml` (skills, each job's `technologies`, a new freelance job, education), `data/about.yaml` (home lab skills), `data/variants.yaml` (years), and the build (`packages/resume/build.mjs`, `docx.mjs`) plus the Skills page.

## Terms

- **Used at:** the jobs a skill's pop-up on the Skills page links to. A job counts when the skill's exact name appears in its text or its `technologies` list. *Avoid:* evidence list, linked jobs.
- **Named:** a link the job's own text already supports. *Avoid:* explicit.
- **Implied:** a link the named tools make near-certain (C# wherever .NET is named), each with a one-line reason in the proposal. *Avoid:* inferred, assumed.
- **Printed line:** the "Technologies:" line under each job in the PDF, Word, and Markdown resumes. *Avoid:* tag line.
- **Studied at / In my home lab:** non-job sources a skill's pop-up can also show (new). *Avoid:* "Used at" for these.

## Why

Most jobs had almost no technical tags, so skills like C# linked to one job even though Ryan used them for years. The goal: every skill's Used at list is complete and generous, especially for long jobs, while every link stays defensible to a hiring manager who clicks through.

## Locked decisions

- **Named and Implied links are approved as written** (Q1). Rejected: approving Named only, or reviewing job by job. The Implied links each cite the tool in the job text they come from; doubtful ones were asked separately.
- **School and the home lab count as evidence, with their own labels** (Q10, Q13). Education entries and the About page's home lab can list skills; the pop-up shows "Studied at: Iowa State University" and "In my home lab" (linking to the About page) separately from "Used at". Rejected: leaving those skills without links, or removing them.
- **`.NET (Core)` links only where tagged on purpose** (Q14). Today the matcher strips "(Core)" and links any ".NET" text, which puts it on Framework-only jobs. It becomes an exact-match keyword. Rejected: leaving the side-effect links.
- **Years of experience: 11+ everywhere** (Q9), counting 2010 to 2013 freelance work, backed by a new freelance job entry. Rejected: professional years only (9+), and spelling out both. The home page's figure becomes software years since 2018 plus the 3 freelance years, so it stays current.
- **Printed resumes leave out tags the job's own text already names** (decided 2026-12-02); the site keeps the full list for Used at.

## Routine choices

### Skills list changes
- Rename `MS Office / VS Code` to `MS Office` (Q27). VS Code stays under `Visual Studio / VS Code`.
- Rename `12+ years software engineering` to `11+ years software engineering`.
- Add: `ServiceNow` (Project Management) and `Jenkins` (DevOps / CI/CD) (Q7); `Visual Basic (VB.NET)` (Languages) (Q14); `Kotest`, `Playwright`, `Bruno` (Build & Testing) (Q15, Q16).
- Rename `Test automation (Playwright, Bruno)` to `Test automation`; Playwright and Bruno become their own skills (Q15).
- Merge `Secure programming` into `Secure coding`, `Vendor partnership` into `Vendor management`, and `Time management in changing priorities` into `Prioritization under change` (Q15).
- Remove `Webpack` (Q12).
- Don't put cut wording back into the Hy-Vee summary; tags carry those links (Q15).

### Per-job additions on top of the approved lists
- **Every software job** (all but UPS): Scrum, Bash, PowerShell, Postman, MS Office.
- **Source Allies:** `.NET Framework` instead of `.NET (Core)` (Q11-15); GitHub Projects, ServiceNow, Azure DevOps, GitHub Actions, Jenkins; Docker, Kubernetes, Ansible; Gherkin; Tailwind, Material UI; Spring Data JPA, Gradle, Maven; Cypress, Selenium; SQLite; Test automation, Playwright, Bruno.
- **Patient Preferred:** GitHub Projects, Jira, GitHub Actions; Docker, Kubernetes; Redis; Gherkin; Tailwind; Dapper; SQL Server Data Tools, SSMS / SSIS; Test automation, Playwright. Keeps `Payment scheduling and processing` (Q11-16) and `.NET (Core)` (.NET 10).
- **Principal:** Azure DevOps; `.NET (Core)` (Q16).
- **Wellabe:** Azure DevOps (tracker and CI); MongoDB, Elasticsearch; Tailwind, Material UI; BizTalk migration (moved from Brownells); `.NET (Core)` (Q16). No hiring or interviewing (Q11-23).
- **Far Reach:** Azure DevOps; `.NET Framework` added since the apps were upgraded off it (Q11-22); keeps `.NET (Core)`.
- **Hy-Vee:** Jira, Kanban, Concourse CI; Visual Basic (VB.NET) and `.NET Framework`, no `.NET (Core)` (Q11-19); Docker, Kubernetes; Redis, Elasticsearch; Gherkin; Express; Tailwind; DevExpress; Exposed; Spring Data JPA, Gradle, Maven; SQL Server Data Tools, SSMS / SSIS; SQLite; Yarn; Test automation, Playwright, Kotest, Cypress. Keeps Java (Q11-18).
- **Stine Seed:** Azure DevOps; Dapper; keeps Azure (portals hosted there, Q11-21); `.NET (Core)` (Q16).
- **Brownells:** Azure DevOps; Redis, Elasticsearch; Dapper; SQL Server Data Tools, SSMS / SSIS. BizTalk migration moves to Wellabe.
- **UPS:** Manual data entry, Mentoring & coaching, Prioritization under change, Communication, MS Office. No Git, no VS Code (Q24).
- **npm** stays where the proposal put it (Q11-17).

### New sources
- **Freelance Web Developer, 2010 to 2013** (Q2, Q4): small websites and web apps for family members plus practice projects; ASP.NET with C#, HTML, CSS, JavaScript; Visual Studio and Notepad++; hosted on Windows Server.
- **Iowa State University:** Eclipse (Q8, Q10).
- **Home lab:** HTMX, MySQL (Q12), Docker, Kubernetes, Linux, Terraform (Q16).

## Verified facts

- Used at matching (`skillEvidence` in `packages/resume/build.mjs`): names split on "/", "(...)" stripped, case-insensitive whole word, across position, summary, highlights, role highlights, and `technologies`.
- `MS Office / VS Code` and `Visual Studio / VS Code` share the "VS Code" word, which is why UPS showed under Visual Studio / VS Code.
- The first professional software job (Brownells) starts 2017-12; the home page counted from 2018-01, and the Manager and Lead summaries said "8+ years".
- Job `technologies` print on the PDF, Word, and Markdown resumes (`docx.mjs` line 76; `build.mjs` lines 30 and 51).
- Iowa State University is in `education` as Computer Engineering coursework, 2013 to 2016.

## Risks

- The printed lines stay long for Source Allies, Patient Preferred, and Hy-Vee even after dropping tags the text names; check page counts after applying.
- Some placements rest on Ryan's memory years later (Q8 notes SQLite at "a few jobs"; Yarn "probably" at Hy-Vee).
- Hy-Vee keeps `C#` from earlier wording ("mixed C# and VB") alongside Visual Basic; drop it if Hy-Vee was VB only.
- Fit Check reads `usedAt` as jobs; school and home-lab sources aren't fed to it unless added separately.

## Deferred

None.

## Open threads

- `Databricks` is tagged at Source Allies but isn't a skill keyword, so it links nothing; adding it under Data was suggested, not decided.
- Several practice-style keywords sit in tool groups (`Enterprise architecture`, `Integration patterns`, `Data modeling`, `Manual data entry`, `Working without source control`); regrouping was noted, not decided.
