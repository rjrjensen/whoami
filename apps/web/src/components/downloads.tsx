import { downloadHref, fmtBytes, FORMAT_LABELS, site, VARIANTS, type Download, type VariantId } from "@/lib/resume";

// Most visitors want one file: the PDF of the version they're viewing. That's the one emphasized action; Word sits
// beside it for applicant tracking systems, and the data formats wait behind "Other formats".
const MAIN = ["pdf", "docx"];

export function Downloads({ current }: { current: VariantId }) {
  const version = VARIANTS.find((v) => v.id === current)!;
  const others = VARIANTS.filter((v) => v.id !== current);
  const d = site.variants[current].downloads;
  const pdf = d.formats.find((f) => f.ext === "pdf");
  const docx = d.formats.find((f) => f.ext === "docx");

  return (
    <section id="downloads" aria-labelledby="downloads-title" className="border-t border-line bg-surface-2">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h1 id="downloads-title" className="font-display text-4xl sm:text-5xl">
          Take the resume with you
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          PDF and Word both work with applicant tracking systems. Need it as data? Markdown, JSON (the{" "}
          <a href="https://jsonresume.org/schema" className="text-accent underline underline-offset-4">
            JSON Resume
          </a>{" "}
          schema), and TOML are under Other formats.
        </p>

        <section aria-labelledby="dl-current" className="mt-10 rounded-3xl border border-accent bg-surface p-6 ring-4 ring-accent-soft sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">The version you&rsquo;re viewing</p>
          <h2 id="dl-current" className="mt-2 font-display text-3xl sm:text-4xl">
            {d.label}
          </h2>
          <p className="mt-2 text-muted">{version.blurb}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {pdf && (
              <FileLink id={current} file={d.file} f={pdf} className="bg-accent px-6 text-accent-ink hover:-translate-y-0.5">
                Download PDF <Size f={pdf} />
              </FileLink>
            )}
            {docx && (
              <FileLink id={current} file={d.file} f={docx} className="border border-line bg-bg px-6 hover:bg-surface-2">
                Word (.docx) <Size f={docx} />
              </FileLink>
            )}
          </div>
          <OtherFormats id={current} file={d.file} formats={d.formats} />
        </section>

        <h2 className="mt-14 font-mono text-xs uppercase tracking-[0.16em] text-muted">Other versions</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {others.map((o) => {
            const od = site.variants[o.id].downloads;
            return (
              <section key={o.id} aria-labelledby={`dl-${o.id}`} className="rounded-2xl border border-line bg-surface p-6">
                <h3 id={`dl-${o.id}`} className="text-lg font-semibold">
                  {od.label}
                </h3>
                <p className="mt-1 text-sm text-muted">{o.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {od.formats
                    .filter((f) => MAIN.includes(f.ext))
                    .map((f) => (
                      <FileLink key={f.ext} id={o.id} file={od.file} f={f} className="border border-line bg-bg px-4 text-sm hover:border-accent hover:bg-accent-soft">
                        {FORMAT_LABELS[f.ext]?.name ?? f.ext} <Size f={f} />
                      </FileLink>
                    ))}
                </div>
                <OtherFormats id={o.id} file={od.file} formats={od.formats} />
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FileLink({ id, file, f, className, children }: { id: VariantId; file: string; f: Download; className: string; children: React.ReactNode }) {
  return (
    <a
      href={downloadHref(id, file, f.ext)}
      download
      data-track="resume_download"
      data-variant={id}
      data-format={f.ext}
      className={`inline-flex min-h-12 items-center gap-2 rounded-full font-medium transition ${className}`}
    >
      {children}
    </a>
  );
}

const Size = ({ f }: { f: Download }) => <span className="font-mono text-xs font-normal opacity-75">{fmtBytes(f.bytes)}</span>;

function OtherFormats({ id, file, formats }: { id: VariantId; file: string; formats: Download[] }) {
  const rest = formats.filter((f) => !MAIN.includes(f.ext));
  if (!rest.length) return null;
  return (
    <details className="group mt-4">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm text-accent underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
        Other formats ({rest.map((f) => FORMAT_LABELS[f.ext]?.name ?? f.ext).join(", ")})
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform group-open:rotate-180">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <ul className="mt-2 grid gap-2 sm:grid-cols-3">
        {rest.map((f) => (
          <li key={f.ext}>
            <a
              href={downloadHref(id, file, f.ext)}
              download
              data-track="resume_download"
              data-variant={id}
              data-format={f.ext}
              className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line bg-bg px-4 transition-colors hover:border-accent hover:bg-accent-soft"
            >
              <span>
                <span className="font-medium">{FORMAT_LABELS[f.ext]?.name ?? f.ext}</span>
                <span className="block text-xs text-muted">{FORMAT_LABELS[f.ext]?.hint}</span>
              </span>
              <span className="font-mono text-xs text-muted">.{f.ext}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
