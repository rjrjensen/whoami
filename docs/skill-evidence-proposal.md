# Skill evidence proposal: which jobs each skill links to

Status: **proposal only, for Ryan's review.** Nothing in `data/resume.yaml` has changed.

## Ryan's decisions (2026-12-02)

These override anything below that disagrees.

- **Scrum** (Q1): add to every software job, i.e. all but UPS.
- **Concourse CI** (Q3): add to Hy-Vee.
- **UPS** (Q24): no Visual Studio or VS Code. Remove `Git` and the VS Code half of `MS Office / VS Code`.
- **MS Office and VS Code** (Q27): split into separate skills. Rename the keyword to `MS Office`; VS Code is covered by `Visual Studio / VS Code`. Jobs that carried `MS Office / VS Code` get `MS Office`; `Visual Studio / VS Code` links follow the per-job lists below (no longer pulled in by the shared "VS Code" word).
- **Years of experience** (Q29): 11+ is accurate, counting freelance development and practice for a few years before UPS. Change the keyword to `11+ years software engineering`, and add a freelance entry to `work` so the record backs it (details to come from Ryan).
- **BizTalk migration** (Q25): belongs to Wellabe, not Brownells. Move it.
- **Printed resumes:** go with the proposal. The PDF, Word, and Markdown resumes leave out tags the job's own text already names; the site keeps the full list for "Used at".
- **Named and Implied links:** not yet approved. Questions 2 to 23, 26, 28, and 30 are still open.

## How to read this

The site's "Used at" list comes from `skillEvidence` in `packages/resume/build.mjs`. A skill links to a job when one of its names appears in the job's position, summary, highlights, role highlights, or `technologies`. Names are split on `/`, `(...)` is dropped, and the match is a case-insensitive whole word. The only way to add a link without rewriting prose is to put the exact keyword name in the job's `technologies`.

- **Named:** the job's own text names the skill, or names something that is the same thing. "Caught today" says whether the current matcher already links it.
- **Implied:** the named stack makes it near-certain. Each one has a one-line reason a hiring manager could follow.
- **Ask Ryan:** plausible for the role, employer, era, and length, but the text doesn't support it. These are questions, not links.

Some Implied rows also cite **earlier wording**: lines Ryan wrote that were cut for length in commit `e97fb12` ("Tighten every experience block..."). They are Ryan's own claims, but a hiring manager won't see them, so they back a link only when the current stack also points the same way.

Counts below were checked by running the real matcher over a copy of the data with the proposed lists in place (dated 2026-11-24).

| Job | Length | Skills linked today | After proposal | New links | Questions |
|---|---|---|---|---|---|
| Source Allies | ~2 yr (current) | 36 | 44 | 8 | 12 |
| Patient Preferred Financial Services | ~5 yr (current, part-time) | 32 | 45 | 13 | 11 |
| Principal Financial Group | ~6 mo | 15 | 18 | 3 | 6 |
| Wellabe, Inc. | ~2 yr | 14 | 23 | 9 | 10 |
| Far Reach Inc. | ~3 mo | 17 | 25 | 8 | 4 |
| Hy-Vee, Inc. | ~2 yr 5 mo | 21 | 32 | 11 | 12 |
| Stine Seed, Inc. | ~6 mo | 14 | 22 | 8 | 5 |
| Brownells, Inc. | ~1 yr 4 mo | 11 | 16 | 5 | 7 |
| UPS | ~4 yr 9 mo | 5 | 5 | 3 added, 3 removed | 2 |

"Skills linked" includes links the matcher creates as side effects, such as `MS Office / VS Code` riding along with `Visual Studio / VS Code`. See [Matcher quirks](#matcher-quirks-that-affect-links).

---

## 1. Source Allies

**Software Consultant** · 2024-12 to present · ~2 years · 4+ client engagements

### Named

| Skill keyword | Reason | Caught today? |
|---|---|---|
| Hiring & interviewing | "Ranked #1 interviewer ... 30+ interviews and ~10 hires." | **No** |
| Mentoring & coaching | "Mentor and teach the company's apprentices"; "including project management and coaching." | **No** |
| Technical delivery leadership | "Technical delivery lead for a regional mutual insurer's ..."; summary says "delivery leadership." | **No** (only `Technical delivery` matches) |
| SQL | "T-SQL" | Yes |
| SQL Server, dbt | Named in the insurer bullet. | Yes |
| Spring / Spring Boot | "Spring Boot" in the i18n bullet. | Yes |
| AWS | "AWS Bedrock" | Yes |
| PingOne, Active Directory / LDAP | Named in the bank bullet. | Yes |
| Figma | Named in the webinar bullet. | Yes |
| Vue.js | "Vue I18n" in the text; `Vue.js` in technologies. | Yes |
| C#, Java, TypeScript, Python, Node.js, GraphQL, React / Next.js, Azure | Already in technologies (as `React`, `Spring Boot`). Earlier wording: "Bootstrapped a generative AI initiative using AWS Bedrock, Python, and Node.js." | Yes |
| Secure coding | "built its first public API and secured it" | Yes |

### Implied

| Skill keyword | Reason |
|---|---|
| JavaScript | Vue.js, React, and Node.js are JavaScript ecosystems; TypeScript compiles to it. |
| HTML | Reworked a web frontend; the Thymeleaf portal and email templates are HTML. |
| CSS / Sass / Less | Reworked a web frontend and built email layouts. Supports CSS; Sass/Less specifically are not implied. |
| .NET (Core) | C# is in the list, and C# on a 2024+ engagement runs on modern .NET. If the C# work was legacy .NET Framework, swap to `.NET Framework`. |
| npm | Vue.js, React, Node.js, and TypeScript projects install packages with npm. If it was Yarn or pnpm, swap it. |

### Ask Ryan

| Skill keyword | Question |
|---|---|
| Maven / Gradle | Which built the Spring Boot portal backend? |
| Spring Data JPA | Did the portal backend use Spring Data JPA? |
| GitHub, GitHub Actions, Azure DevOps, Concourse CI | What did CI/CD and source hosting run on across the engagements? |
| Docker, Kubernetes | Were any engagements containerized? |
| Jira, Scrum, Kanban | The insurer bullet says "project management." What tool and process did you use? |
| SSMS / SSIS, SQL Server Data Tools | Did the T-SQL data engineering work use SSMS, SSIS, or SSDT database projects? |
| Terraform, Lambda, S3 | Did the Bedrock initiative use other AWS services or IaC? |
| Entity Framework Core, Dapper | What data access did the C# work use? |
| JetBrains IDEs | IntelliJ for the Java/Spring Boot work? |
| Tailwind, Material UI, Bootstrap, HTMX | Did the bank frontend rework use any of these? |
| Express, Apollo GraphQL | Express for the Node.js work? Apollo for GraphQL? |
| Postman | Used alongside or before Bruno? |

### Proposed `technologies`

```yaml
technologies: ["C#", Java, TypeScript, JavaScript, Python, SQL, HTML, CSS / Sass / Less, .NET (Core), Spring Boot, GraphQL, Node.js, Vue.js, React, npm, SQL Server, Databricks, dbt, AWS Bedrock, Azure, PingOne, Active Directory / LDAP, Git, Visual Studio / VS Code, Figma, "Test automation (Playwright, Bruno)", LLM evaluation, Data modeling, Enterprise architecture, Integration patterns, Secure coding, Technical delivery leadership, Technical delivery, Platform strategy, Estimation and proofs of concept, Agile, Hiring & interviewing, Mentoring & coaching, Stakeholder management, Written communication, Communication, Manual process documentation, Time management in changing priorities, Prioritization under change]
```

- **44 entries (was 35). Flag: this is long for the printed Technologies line.**
- The text already catches these, so they can be dropped from the list to shorten the printed line: SQL, SQL Server, dbt, PingOne, Active Directory / LDAP, Figma, Technical delivery.
- `MS Office / VS Code` is replaced by `Visual Studio / VS Code`. Both keywords still link because they share the "VS Code" token.
- `React`, `Spring Boot`, `AWS Bedrock`, and `Databricks` are kept but aren't exact keyword names. The first three still match a keyword. `Databricks` matches nothing.

---

## 2. Patient Preferred Financial Services

**Fractional CTO** · 2021-11 to present (part-time now) · ~5 years · solo owner of the platform

### Named

| Skill keyword | Reason | Caught today? |
|---|---|---|
| Technology strategy & budgeting | "Own technology strategy, budget ..." | **No** |
| Vendor management | "Own ... vendor relationships (DataX, ACHeck, Web.com)." Earlier wording: "budget and vendor selection." | **No** |
| Payment scheduling and processing | "clinic payment and patient-management platform"; "critical third-party integrations, including ACH payments." Processing is named. Scheduling is not; see Ask. | **No** |
| AngularJS, React / Next.js | "from an AngularJS frontend ... to SSR Next.js" | Yes |
| .NET Framework, .NET (Core) | ".NET Framework API" → "modern .NET Minimal APIs" | Yes |
| SQL Server, PostgreSQL, SQL | Named in the modernization bullet. | Yes |
| AWS, EC2, RDS, Lambda, OpenNext | Named in the modernization bullet. | Yes |
| CloudFront, Terraform | In technologies. Earlier wording: "Terraform, CloudFront path-based routing." | Yes |
| Linux (cron) | "crontab on a nano Linux instance" | Yes |
| Secure coding | "security and compliance" | Yes |

### Implied

| Skill keyword | Reason |
|---|---|
| C# | A .NET Framework API and .NET Minimal APIs are C#. |
| JavaScript | AngularJS is JavaScript, and Next.js is a JavaScript framework. |
| TypeScript | Next.js projects are TypeScript by default. |
| HTML, CSS / Sass / Less | Both frontends render HTML and CSS. Sass/Less specifically are not implied. |
| Node.js | OpenNext runs the Next.js server as a Node.js Lambda. |
| S3 | OpenNext on AWS serves static assets and cache from S3 behind CloudFront. |
| npm | Packages for the Next.js app. If it was Yarn or pnpm, swap it. |
| NuGet | Upgrading .NET Framework 4.5 to .NET 10 means migrating the NuGet packages. |
| SSMS / SSIS | Running SQL Server with SQL Agent jobs on Windows Server means SSMS. Swap to Ask if you managed it some other way. |
| Visual Studio / VS Code | Standard for a .NET Framework codebase. Already linked through `MS Office / VS Code`. |

### Ask Ryan

| Skill keyword | Question |
|---|---|
| Payment scheduling and processing | Does the platform schedule patient payment plans? That confirms the "scheduling" half of the keyword. |
| Bash | Are the cron jobs shell scripts? |
| PowerShell | Did you script the Windows Server 2012 boxes? |
| Entity Framework Core, Dapper | What data access do the .NET APIs use, before and after the move to PostgreSQL? |
| GitHub, GitHub Actions | Where does the code live, and how do Lambda and OpenNext deploys run? |
| Docker | Container-image Lambdas or local dev containers? |
| Bootstrap, Tailwind, Material UI | Which UI libraries did the AngularJS app and the Next.js rewrite use? |
| GitHub Projects, Kanban, Jira | How do you track the work as the only developer? |
| Estimation and proofs of concept | Did you scope or prototype the modernization steps for leadership? |
| Postman | Used for testing vendor APIs (DataX, ACHeck)? |
| JetBrains IDEs | Rider or WebStorm? |

### Proposed `technologies`

```yaml
technologies: ["C#", TypeScript, JavaScript, SQL, HTML, CSS / Sass / Less, .NET Framework, .NET (Core), React / Next.js, AngularJS, Node.js, npm, NuGet, SQL Server, PostgreSQL, SSMS / SSIS, AWS, EC2, S3, RDS, CloudFront, Lambda, OpenNext, Linux (cron), Terraform, Git, Visual Studio / VS Code, "Test automation (Playwright, Bruno)", Production software engineering, Payment scheduling and processing, Data modeling, Enterprise architecture, Integration patterns, Secure coding, Technology strategy & budgeting, Platform strategy, Technical delivery, Vendor management, Vendor partnership, Stakeholder management, Communication, Manual process documentation, Working without source control, Prioritization under change]
```

- **44 entries (was 22). Flag: long.**
- The text already catches these, so they can be dropped to shorten the printed line: SQL, .NET Framework, .NET (Core), React / Next.js, AngularJS, SQL Server, PostgreSQL, AWS, EC2, RDS, Lambda, OpenNext, Linux (cron).
- The five migration-arrow entries (`".NET Framework 4.5 → .NET 10"`, `AngularJS → Next.js`, `SQL Server → PostgreSQL`, `EC2 → CloudFront + Lambda + OpenNext`, `SQL Jobs → Linux (crontab)`) are replaced by exact names. They do match keywords through their tokens, and they repeat what the highlight already says. If you like them on the printed resume, keep them and add only the new keywords. Linking is the same either way.

---

## 3. Principal Financial Group

**Contract Senior Software Engineer** · 2024-06 to 2024-12 · ~6 months

### Named

| Skill keyword | Reason | Caught today? |
|---|---|---|
| GitHub Actions, GitHub | "Set up CI/CD in GitHub Actions" | Yes |
| AWS, Lambda | "on-prem-to-AWS migrations using Lambda and SNS" | Yes |
| .NET (Core) | "legacy .NET applications." Caught by the bare ".NET" token. "Modernized" supports modern .NET as the target. | Yes |
| Integration patterns | SNS pub/sub (earlier wording: "SNS for pub/sub messaging"). | Yes (already in technologies) |

### Implied

| Skill keyword | Reason |
|---|---|
| C# | .NET applications and .NET Lambdas are C#. |
| .NET Framework | "Modernized legacy .NET applications": legacy .NET in 2024 means .NET Framework. |
| NuGet | Restoring NuGet packages is part of every .NET pipeline build. Caching it is a standard way to cut build time. |
| Visual Studio / VS Code | .NET shop. Already linked through `MS Office / VS Code`. |

### Ask Ryan

| Skill keyword | Question |
|---|---|
| Azure DevOps (or other CI) | What did the existing pipelines run on before you set up GitHub Actions? |
| SQL, SQL Server | Did the legacy apps use SQL Server? |
| Docker, Terraform | Any containers or IaC in the AWS migrations? |
| Jira, Scrum, Agile | Team process and tracker? |
| Entity Framework Core | In the modernized apps? |
| PowerShell | In pipeline scripts? |

### Proposed `technologies`

```yaml
technologies: ["C#", .NET Framework, .NET (Core), NuGet, GitHub, GitHub Actions, AWS, Lambda, Git, Visual Studio / VS Code, Enterprise architecture, Integration patterns, Secure coding, Technical delivery, Platform strategy, Manual process documentation, Communication]
```

- 17 entries (was 9).
- The text already catches these, so they can be dropped: .NET (Core), GitHub, GitHub Actions, AWS, Lambda.

---

## 4. Wellabe, Inc.

**Software Engineer 3** · 2022-07 to 2024-06 · ~2 years · team lead

### Named

| Skill keyword | Reason | Caught today? |
|---|---|---|
| Mentoring & coaching | "Mentored 7 junior and mid-level engineers and paired with each intern"; "training and supporting every engineer." | **No** |
| Technical delivery leadership | "Led small teams modernizing ..."; "Led the team that owned the company's main revenue-generating product." | **No** |
| WPF, Blazor | "Migrated WPF desktop apps to Blazor web apps" | Yes |

### Implied

| Skill keyword | Reason |
|---|---|
| C# | WPF and Blazor are C#/.NET technologies. |
| .NET (Core) | Blazor requires modern .NET. The text never says ".NET", so this isn't linked today. |
| .NET Framework | Legacy WPF desktop apps being modernized in 2022 to 2024 are .NET Framework. |
| HTML, CSS / Sass / Less | Blazor web apps are Razor components that render HTML and CSS. |
| NuGet | Any .NET build, and "reengineered CI/CD" restores NuGet packages. |
| Written communication | "built a department wiki to centralize documentation" |
| Visual Studio / VS Code | .NET shop. Already linked through `MS Office / VS Code`. |

### Ask Ryan

| Skill keyword | Question |
|---|---|
| SQL, SQL Server, SSMS / SSIS, SQL Server Data Tools | What data did the "business-critical daily batch programs" touch, and with what tools? |
| Entity Framework Core, Dapper | Data access in the Blazor apps? |
| Azure DevOps, GitHub Actions | What did you reengineer the CI/CD on? |
| Test automation (Playwright, Bruno) | You "added test-coverage requirements." The keyword names Playwright and Bruno. Did you use either? Otherwise, which tools? |
| DevExpress | Were the WPF apps built on DevExpress controls? (DevExpress links to no job today.) |
| Azure | Where were the Blazor apps hosted? |
| Jira, Scrum, Agile, Kanban | Team process and tracker? |
| Hiring & interviewing | Did you interview candidates as team lead? |
| Docker | Any containers? |
| JetBrains IDEs | Rider? |

### Proposed `technologies`

```yaml
technologies: ["C#", HTML, CSS / Sass / Less, .NET (Core), .NET Framework, Blazor, WPF, NuGet, Git, Visual Studio / VS Code, Data modeling, Enterprise architecture, Integration patterns, Secure coding, Technical delivery leadership, Technical delivery, Platform strategy, Mentoring & coaching, Stakeholder management, Written communication, Communication, Manual process documentation]
```

- 22 entries (was 11).
- The text already catches these, so they can be dropped: Blazor, WPF.

---

## 5. Far Reach Inc.

**Contract Senior Software Developer** (via Modis) · 2022-03 to 2022-06 · ~3 months

### Named

| Skill keyword | Reason | Caught today? |
|---|---|---|
| Angular, RxJS, Bootstrap | Named in the summary. | Yes |
| .NET (Core), SQL Server, SQL, Azure | ".NET, and SQL Server on Azure" | Yes |

### Implied

| Skill keyword | Reason |
|---|---|
| C# | .NET and ASP.NET Boilerplate are C#. |
| TypeScript | Angular (2+) is written in TypeScript. |
| JavaScript | Angular, RxJS, and PrimeNG are JavaScript libraries. |
| HTML, CSS / Sass / Less | Full-stack Angular features with Bootstrap and PrimeNG. Sass/Less specifically are not implied. |
| Entity Framework Core | The ASP.NET Boilerplate Angular template is ASP.NET Core with EF Core as its data layer. |
| npm | The Angular CLI installs with npm. |
| NuGet | .NET packages, including ASP.NET Boilerplate itself. |
| Visual Studio / VS Code | .NET shop. Already linked through `MS Office / VS Code`. |

### Ask Ryan

| Skill keyword | Question |
|---|---|
| .NET Framework | "Upgraded the company's internal .NET applications": were they upgraded from .NET Framework? |
| Azure DevOps | CI/CD or boards? |
| Jira, Scrum | Team process and tracker? |
| SSMS / SSIS | For the SQL Server work? |

### Proposed `technologies`

```yaml
technologies: ["C#", TypeScript, JavaScript, SQL, HTML, CSS / Sass / Less, .NET (Core), Angular, RxJS, Bootstrap, Entity Framework Core, NuGet, npm, SQL Server, Azure, Git, Visual Studio / VS Code, Data modeling, Enterprise architecture, Integration patterns, Secure coding, Technical delivery, Platform strategy, Communication]
```

- 24 entries (was 9).
- The text already catches these, so they can be dropped: SQL, .NET (Core), Angular, RxJS, Bootstrap, SQL Server, Azure.

---

## 6. Hy-Vee, Inc.

**Software Engineer** · 2019-10 to 2022-03 · ~2 years 5 months

### Named

| Skill keyword | Reason | Caught today? |
|---|---|---|
| Apollo GraphQL | "federated with Apollo" (earlier wording: "Apollo Federation"). | **No** (the matcher needs "Apollo GraphQL") |
| Technical delivery leadership | "Led the move of widely used shared libraries ... with CI/CD, artifact storage, and automated tests." | **No** |
| Kotlin, Spring / Spring Boot, Ktor, GraphQL, React / Next.js, Google Cloud | Named in the summary. | Yes |
| GitHub | "from a file share to GitHub" | Yes |
| .NET (Core) | "legacy .NET". Caught by the bare ".NET" token. See the question below. | Yes |
| Test automation (Playwright, Bruno) | "automated tests". See the question below about the tools in the keyword name. | Yes (already in technologies) |

### Implied

| Skill keyword | Reason |
|---|---|
| C# | Legacy .NET and WinForms. Earlier wording: "primarily .NET (mixed C# and VB) with WinForms frontends." |
| .NET Framework | Legacy .NET with WinForms in 2019 to 2022 is .NET Framework. |
| Java | Spring Boot is a Java framework, and Kotlin services on it use Java libraries. This is the weakest Implied link. Move it to Ask if you never wrote Java there. |
| JavaScript | The greenfield React frontends. |
| HTML, CSS / Sass / Less | React web frontends. Sass/Less specifically are not implied. |
| RxJS | Earlier wording: "Greenfield applications were built with React and RxJS." |
| NuGet | Moving .NET shared libraries off a file share into "artifact storage" means packaging them, which for .NET is NuGet. |
| JetBrains IDEs | Kotlin is a JetBrains language, and Kotlin/Ktor development is done in IntelliJ IDEA. |
| Visual Studio / VS Code | Legacy .NET and WinForms. Already linked through `MS Office / VS Code`. |

### Ask Ryan

| Skill keyword | Question |
|---|---|
| Concourse CI, GitHub Actions, Azure DevOps | What ran the CI/CD you sped up, and the new pipeline for the shared libraries? (Concourse CI is marked proficient and links to no job.) |
| Docker, Kubernetes | Were the Google Cloud services containerized (GKE, Cloud Run)? |
| SQL, SQL Server, PostgreSQL | Where did the tax records live, centrally and on the store servers? |
| Gradle, Maven | What built the Kotlin services? (Likely Gradle with Ktor.) |
| Exposed, Spring Data JPA | Data access in the Kotlin services? |
| Node.js, Express, TypeScript | Did you work on the Apollo gateway (Node.js in that era)? Was the React code in TypeScript? |
| Material UI, Webpack, Yarn | React app tooling and UI library? |
| DevExpress | Were the WinForms apps built on DevExpress controls? |
| Jira, Scrum, Agile, Kanban | Team process and tracker? |
| Cypress, Selenium, Gherkin; Test automation (Playwright, Bruno) | Which test tools did the "automated tests" use? Bruno wasn't released until around 2022, so the Bruno half of the keyword probably doesn't apply to this job. |
| .NET (Core) | Was any of the .NET at Hy-Vee modern .NET? If not, the link exists only because the matcher reads "legacy .NET" as .NET (Core). |
| Postman | For the Tax API? |

### Proposed `technologies`

```yaml
technologies: ["C#", Kotlin, Java, JavaScript, HTML, CSS / Sass / Less, .NET Framework, .NET (Core), Spring Boot, Ktor, GraphQL, Apollo GraphQL, React, RxJS, NuGet, Google Cloud, GitHub, Git, JetBrains IDEs, Visual Studio / VS Code, "Test automation (Playwright, Bruno)", Data modeling, Enterprise architecture, Integration patterns, Secure coding, Technical delivery leadership, Technical delivery, Stakeholder management, Communication, Manual process documentation, Prioritization under change]
```

- 31 entries (was 12).
- The text already catches these, so they can be dropped: Kotlin, .NET (Core), Spring Boot, Ktor, GraphQL, React, GitHub, Google Cloud.
- `C#` and `RxJS` are backed by earlier wording that was cut. Putting a few words back in the summary would make them visible to a hiring manager, for example "legacy C#/.NET and WinForms" and "React and RxJS".

---

## 7. Stine Seed, Inc.

**Software Developer** · 2019-04 to 2019-10 · ~6 months

### Named

| Skill keyword | Reason | Caught today? |
|---|---|---|
| Angular, .NET (Core) | "(Angular, .NET Core)" | Yes |
| Azure DevOps | "set up CI/CD in Azure DevOps" (earlier wording: "custom Azure DevOps processes I built"). | Yes |
| Azure | Only through the "Azure" token inside "Azure DevOps". This is a matcher artifact; see the question below. | Yes |

### Implied

| Skill keyword | Reason |
|---|---|
| C# | .NET Core backends are C#. |
| TypeScript, JavaScript | Angular (2+) is TypeScript in a JavaScript ecosystem. |
| HTML, CSS / Sass / Less | Angular employee portals. |
| npm | The Angular CLI installs with npm. |
| NuGet | .NET Core packages, restored in the Azure DevOps pipelines you built. |
| Stakeholder management | "kept a tight feedback loop with users" |
| Visual Studio / VS Code | .NET shop. Already linked through `MS Office / VS Code`. |

### Ask Ryan

| Skill keyword | Question |
|---|---|
| Entity Framework Core | In the .NET Core backends? |
| SQL, SQL Server | Database for production, packaging, and sales data? |
| Azure | Were the portals hosted on Azure? If not, Azure links here only because of "Azure DevOps". |
| Agile, Scrum, Jira | Team process? Azure Boards counts toward `Azure DevOps`, not `Jira`. |
| Bootstrap, Angular Material | UI library? The `Material UI` keyword is React's MUI, so Angular Material shouldn't link to it. |

### Proposed `technologies`

```yaml
technologies: ["C#", TypeScript, JavaScript, HTML, CSS / Sass / Less, .NET (Core), Angular, npm, NuGet, Azure DevOps, Git, Visual Studio / VS Code, Data modeling, Enterprise architecture, Integration patterns, Secure coding, Technical delivery, Stakeholder management, Communication, Prioritization under change]
```

- 20 entries (was 9).
- The text already catches these, so they can be dropped: .NET (Core), Angular, Azure DevOps.

---

## 8. Brownells, Inc.

**Associate .NET Developer** · 2017-12 to 2019-04 · ~1 year 4 months

### Named

| Skill keyword | Reason | Caught today? |
|---|---|---|
| .NET Framework, jQuery, Bootstrap | Named in the summary. | Yes |
| .NET (Core) | Caught by ".NET" in the position and ".NET Framework". This one is actually defensible: **Razor Pages** only exists in ASP.NET Core (2.0+). | Yes |
| Integration patterns | "pub/sub message pathways and failover on IBM MQ" | Yes (already in technologies) |

### Implied

| Skill keyword | Reason |
|---|---|
| C# | .NET Framework APIs and Razor Pages are C#. |
| JavaScript | jQuery (earlier wording also says "AJAX"). |
| HTML, CSS / Sass / Less | Razor Pages and Bootstrap frontend. |
| NuGet | .NET packages, including the IBM MQ client libraries. |
| Visual Studio / VS Code | .NET shop. Already linked through `MS Office / VS Code`. |

### Ask Ryan

| Skill keyword | Question |
|---|---|
| SQL, SQL Server, SSMS / SSIS, SQL Server Data Tools | Did the ERP, WMS, and POS integration touch SQL Server? |
| Dapper (or Entity Framework 6) | Data access? EF6 is not `Entity Framework Core`, so it shouldn't link to that keyword. |
| Azure DevOps | TFS or Azure DevOps for source control and builds? |
| Scrum, Jira | You earned Scrum Fundamentals in 2018 while you were here. Did the team run Scrum? |
| Postman | For the API work? |
| PowerShell | Any scripting? |
| BizTalk migration | This is in technologies, but the text never mentions BizTalk. A hiring manager who clicks it won't see why. Should the summary say what was migrated off BizTalk? |

### Proposed `technologies`

```yaml
technologies: ["C#", JavaScript, HTML, CSS / Sass / Less, .NET Framework, .NET (Core), jQuery, Bootstrap, NuGet, Git, Visual Studio / VS Code, BizTalk migration, Integration patterns, Manual process documentation, Communication]
```

- 15 entries (was 6).
- The text already catches these, so they can be dropped: .NET Framework, .NET (Core), jQuery, Bootstrap.

---

## 9. UPS

**Package Handler → Local Sort Supervisor → Package Center Supervisor** · 2013-03 to 2017-12 · ~4 years 9 months · base and manager versions only

### Named

| Skill keyword | Reason | Caught today? |
|---|---|---|
| Mentoring & coaching | "personally trained more than half of them"; "handled training, certifications" (earlier wording: "kept their certifications current"). | **No** |
| Manual data entry | "tracked fuel use, time-card accuracy, and the delivery-area map" | Yes (already in technologies) |
| Communication | Supervising 70+ people. | Yes (already in technologies) |

### Implied

| Skill keyword | Reason |
|---|---|
| Prioritization under change | "kept routes on track, handled emergencies" |
| Time management in changing priorities | Same evidence. This keyword nearly duplicates the one above; see [Keyword hygiene](#keyword-hygiene). |

### Ask Ryan

| Skill keyword | Question |
|---|---|
| Hiring & interviewing | Did you interview or hire as a supervisor? The text says "terminations" and "personnel management" but not hiring. |
| Git, MS Office / VS Code | **Proposed for removal.** `Git` at a package center isn't defensible. `MS Office / VS Code` makes UPS appear under **Visual Studio / VS Code** on the Skills page, because the two keywords share the "VS Code" token. If you want MS Office credit here, rename the keyword to `MS Office` and add that. |

### Proposed `technologies`

```yaml
technologies: [Manual data entry, Mentoring & coaching, Prioritization under change, Time management in changing priorities, Communication]
```

Add `MS Office` if the keyword is renamed.

---

## Skills that still link to zero jobs

These 35 keywords would still have an empty "Used at" list after this proposal. The ones marked **proficient** in `skills:` are the most visible gaps.

- **Proficient, no evidence:** Concourse CI, Docker, Scrum, Jira
- **Languages:** Bash, PowerShell
- **Frameworks and UI:** Express, Tailwind, HTMX, Material UI, DevExpress
- **DevOps:** Ansible
- **ORM:** Spring Data JPA, Dapper, Exposed
- **Containers:** Kubernetes
- **Data:** MySQL, SQLite, MongoDB, Redis, Elasticsearch
- **Build & Testing:** Gradle, Maven, Yarn, Webpack, Cypress, Selenium, Gherkin, Secure programming
- **Tooling:** Eclipse, Postman, SQL Server Data Tools
- **Project Management:** Kanban, GitHub Projects
- **Leadership:** 12+ years software engineering

Proficient skills that end up with only one job: Entity Framework Core (Far Reach, Implied) and Terraform (Patient Preferred).

Nothing in the record points to Ansible, HTMX, MySQL, SQLite, MongoDB, Redis, Elasticsearch, Eclipse, or Gherkin at any job. They may come from the home lab, personal projects, or school. Project evidence doesn't feed "Used at" today; `skillEvidence` only reads `work`.

---

## Questions for Ryan

### A. Zero-evidence skills: where did you use these?

1. **Scrum / Jira / Kanban / Agile / GitHub Projects:** Scrum and Jira are marked proficient but link nowhere. For each job, what process and tracker did the team use? Brownells (Scrum Fundamentals 2018), Hy-Vee, Wellabe, and Source Allies (the insurer engagement's "project management") are the likeliest.
2. **Docker / Kubernetes:** Hy-Vee (Google Cloud services), Source Allies engagements, Patient Preferred (container Lambdas?), Wellabe?
3. **Concourse CI / Azure DevOps / GitHub Actions:** what CI ran at Hy-Vee (both CI/CD bullets), Wellabe ("reengineered CI/CD"), Principal (the pipelines before GitHub Actions), and Source Allies?
4. **Entity Framework Core / Dapper:** Wellabe, Stine, Patient Preferred, Principal, Source Allies? (Far Reach is proposed as Implied.)
5. **Gradle / Maven:** Hy-Vee (Kotlin/Ktor/Spring Boot) and Source Allies (Spring Boot portal).
6. **Spring Data JPA / Exposed:** Hy-Vee Kotlin services, Source Allies portal.
7. **Express / Node.js / TypeScript at Hy-Vee:** did you work on the Apollo gateway? Was the React code TypeScript?
8. **Material UI / Tailwind / Webpack / Yarn:** Hy-Vee React, Patient Preferred Next.js, Source Allies bank frontend.
9. **DevExpress:** Wellabe WPF or Hy-Vee WinForms?
10. **Cypress / Selenium / Gherkin:** Hy-Vee "automated tests", Wellabe "test-coverage requirements".
11. **Bash / PowerShell:** Patient Preferred cron jobs and Windows Server, pipeline scripts anywhere.
12. **Postman:** any API work (Hy-Vee Tax API, Brownells, Patient Preferred vendor APIs, Source Allies before Bruno).
13. **SQL Server Data Tools / SSMS / SSIS:** Wellabe batch programs, Brownells, Source Allies insurer engagement.
14. **Ansible, HTMX, MySQL, SQLite, MongoDB, Redis, Elasticsearch, Eclipse, Gherkin, Kanban:** is there any job? If not, should they stay in `skills:` without evidence, or should "Used at" also read personal projects from `about.yaml`?

### B. Confirm or correct specific links

15. Source Allies: is the C# work modern .NET (Core) or .NET Framework?
16. Patient Preferred: does the platform schedule payment plans (the "scheduling" half of `Payment scheduling and processing`)?
17. Patient Preferred, Far Reach, Stine, and Source Allies: npm, or Yarn/pnpm?
18. Hy-Vee: keep `Java` as Implied (Spring Boot), or Kotlin only?
19. Hy-Vee: was any .NET there modern .NET? The matcher links `.NET (Core)` from "legacy .NET" regardless.
20. Hy-Vee: does `Test automation (Playwright, Bruno)` belong there? Bruno wasn't released until around 2022.
21. Stine: were the portals hosted on Azure? The matcher links `Azure` from "Azure DevOps".
22. Far Reach: were the "internal .NET applications" upgraded from .NET Framework?
23. Wellabe and UPS: did you interview or hire?
24. UPS: OK to remove `Git` and `MS Office / VS Code`?
25. Brownells: should the text mention BizTalk, since `BizTalk migration` is tagged there?
26. Hy-Vee: put "C#" and "RxJS" back in the summary so those links are visible?

### C. Keyword hygiene

27. Rename `MS Office / VS Code` to `MS Office`? See quirk 1 below.
28. Merge the near-duplicates? `Secure coding` / `Secure programming`, `Vendor partnership` / `Vendor management`, `Time management in changing priorities` / `Prioritization under change`. (`Technical delivery` / `Technical delivery leadership` are distinct enough to keep.)
29. `12+ years software engineering`: the record's first software job starts 2017-12, about 9 years ago, and the Manager and Lead summaries say "8+ years". It can't link to a single job either. Drop it, or reword it to match the record?
30. Rename `Test automation (Playwright, Bruno)` to `Test automation` and name the tools per job?

---

## Matcher quirks that affect links

1. **`MS Office / VS Code` and `Visual Studio / VS Code` share the "VS Code" token.** Any job carrying either keyword links both. Today that puts UPS under Visual Studio / VS Code. It also means every dev job "uses MS Office" whenever it uses Visual Studio.
2. **`.NET (Core)` matches any ".NET".** "(Core)" is stripped before matching. "legacy .NET", ".NET Framework", and "Associate .NET Developer" all link `.NET (Core)`. Without changing prose or the matcher, `.NET (Core)` can't be kept off a Framework-only job. This affects Hy-Vee and Principal; Brownells is saved by Razor Pages.
3. **`Azure` matches inside "Azure DevOps".** Stine links Azure only because of this.
4. **Benign token overlaps:** `SQL` matches "SQL Server", "T-SQL", and "SQL Jobs". `AWS` matches "AWS Bedrock". `Spring` matches "Spring Boot" and would match "Spring Data JPA". `GraphQL` matches "Apollo GraphQL". `Technical delivery` matches "Technical delivery leadership" and "Technical delivery lead". `Communication` matches "Written communication". `React` and `Next.js` each match `React / Next.js`.
5. **Common English words used as tokens:** `Less` (from `CSS / Sass / Less`), `Exposed`, `Express`, `Spring`, `Agile`, `Communication`, `Bootstrap`. None misfire today ("Bootstrapped" doesn't match `Bootstrap`). A future bullet saying "less than", "exposed", or "bootstrap a team" would create a false link.
6. **Not caught despite being named:** "Technical delivery lead" doesn't match `Technical delivery leadership`. "federated with Apollo" doesn't match `Apollo GraphQL`. "Mentored", "Mentor", and "trained" don't match `Mentoring & coaching`. "interviewer" doesn't match `Hiring & interviewing`. "budget" doesn't match `Technology strategy & budgeting`. "vendor relationships" doesn't match `Vendor management`. "automated tests" doesn't match `Test automation`. These are why the Named rows marked **No** need tags.

## `technologies` entries that aren't skill keywords

| Job | Entry | Effect on matching |
|---|---|---|
| Source Allies | `React` | Matches `React / Next.js` through the "React" token. Fine. |
| Source Allies | `Spring Boot` | Matches `Spring / Spring Boot`. Fine. |
| Source Allies | `AWS Bedrock` | Matches `AWS`. Fine. |
| Source Allies | `Databricks` | Matches nothing. Consider adding `Databricks` as a Data keyword; it's named in the text too. |
| Patient Preferred | `".NET Framework 4.5 → .NET 10"` | Matches `.NET Framework` and `.NET (Core)`. |
| Patient Preferred | `AngularJS → Next.js` | Matches `AngularJS` and `React / Next.js`. |
| Patient Preferred | `SQL Server → PostgreSQL` | Matches `SQL Server`, `PostgreSQL`, and `SQL`. |
| Patient Preferred | `EC2 → CloudFront + Lambda + OpenNext` | Matches `EC2`, `CloudFront`, `Lambda`, and `OpenNext`. |
| Patient Preferred | `SQL Jobs → Linux (crontab)` | Matches `Linux (cron)` (through "Linux") and `SQL`. |

All five arrow entries work for matching and repeat the modernization highlight. `Production software engineering` *is* a keyword (Build & Testing group), so it links normally.

## Keyword hygiene

- Several `skills:` keywords are practices or traits rather than tools. They sit in tool groups: `Production software engineering`, `LLM evaluation`, `Enterprise architecture`, `Integration patterns`, and `Secure coding` under Build & Testing; `Payment scheduling and processing`, `BizTalk migration`, and `MS Office / VS Code` under Tooling; `Manual data entry` and `Data modeling` under Data; `Working without source control` and `12+ years software engineering` under Leadership. This proposal doesn't move them, but they read oddly on the Skills page.
- Some existing soft-skill tags have thin support in the text: `Platform strategy` on two short contracts (Far Reach, 3 mo; Principal, 6 mo); `Enterprise architecture` on Stine (6 mo, Software Developer) and Far Reach; `Secure coding` on most jobs with no security mention in the text. They're kept because they're Ryan's own tags. A hiring manager who clicks them won't find a matching sentence.

## Printed resume length

The `technologies` list prints on every job in the PDF, DOCX, and Markdown (`packages/resume/docx.mjs` line 76; `build.mjs` lines 30 and 51). With the full proposed lists, Source Allies and Patient Preferred each print 44 entries, and Hy-Vee prints 31. Dropping the entries the text already catches (listed under each job) shortens them by 5 to 13 each. Flagged, not solved.
