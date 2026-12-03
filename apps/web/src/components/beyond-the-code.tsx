import Image from "next/image";
import photos from "@/content/photos.json";
import { site, type AboutPhoto } from "@/lib/resume";
import { LoopingClip } from "./looping-clip";

// Photos are framed like plates in a storybook: an arched window for people and hobbies, a circle for Marbles. Each
// sits on a thin accent outline printed slightly off-register, which snaps into place when you hover the card.
// Sections without a photo (or whose photo hasn't been prepared with `npm run photos`) simply show no frame.
const SHAPES = {
  arch: "aspect-[4/5] rounded-t-full rounded-b-2xl",
  circle: "aspect-square rounded-full",
};

function Plate({ photo, shape, sizes, className = "" }: { photo?: AboutPhoto; shape: keyof typeof SHAPES; sizes: string; className?: string }) {
  const file = photo && (photos as Record<string, { src: string; width: number; height: number; video?: string }>)[photo.file];
  if (!photo || !file) return null;
  return (
    <figure className={className}>
      <div className="relative">
        <span
          aria-hidden="true"
          className={`absolute inset-0 translate-x-2.5 translate-y-2.5 border-[1.5px] border-accent transition-transform duration-500 ease-out group-hover/plate:translate-x-0 group-hover/plate:translate-y-0 motion-reduce:transition-none ${SHAPES[shape]}`}
        />
        {file.video ? (
          <LoopingClip src={file.video} poster={file.src} label={photo.alt} frameClass={SHAPES[shape]} position={photo.position} />
        ) : (
          <div className={`relative overflow-hidden bg-surface-2 ${SHAPES[shape]}`}>
            <Image src={file.src} alt={photo.alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: photo.position ?? "50% 50%" }} />
          </div>
        )}
      </div>
      {photo.caption && <figcaption className="mt-4 font-display text-lg italic text-muted">{photo.caption}</figcaption>}
    </figure>
  );
}

export function BeyondTheCode() {
  const { beyond, projects } = site.about;
  const [featured, ...rest] = beyond;
  return (
    <section id="beyond" aria-labelledby="beyond-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">I&rsquo;m not just a terminal and an IDE</p>
        <h1 id="beyond-title" className="mt-2 font-display text-4xl sm:text-5xl">
          Beyond the code
        </h1>

        {/* First and foremost: family gets the big plate. */}
        <div className="group/plate mt-12 grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <Plate photo={featured.photo} shape="arch" sizes="(min-width: 768px) 24rem, 90vw" className="mx-auto w-full max-w-sm" />
          <div className={featured.photo ? "" : "md:col-span-2"}>
            <h2 className="font-display text-4xl sm:text-5xl">{featured.title}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{featured.text}</p>
            {/* Smaller round plates under the story: the people in it. */}
            {featured.more && featured.more.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-8">
                {featured.more.map((m) => (
                  <li key={m.file}>
                    <Plate photo={m} shape="circle" sizes="10rem" className="w-36 sm:w-40" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <ul className="mt-16 grid gap-x-4 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((b) => (
            <li key={b.title} className="reveal group/plate rounded-2xl border border-line bg-surface p-6">
              {/* Breaks out of the card's top edge, so the photo reads as pinned on rather than boxed in; text wraps it. */}
              <Plate photo={b.photo} shape="arch" sizes="7rem" className="float-right -mt-14 mb-3 ml-5 w-24 sm:w-28" />
              <h2 className="text-lg font-semibold">{b.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{b.text}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 font-mono text-xs uppercase tracking-[0.16em] text-muted">Side projects</h2>
        <ul className="mt-4 grid gap-4">
          {projects.map((p) => (
            <li key={p.name} className="reveal group/plate grid items-center gap-6 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8 sm:p-8">
              <Plate photo={p.photo} shape="circle" sizes="10rem" className="w-36 sm:w-40" />
              <div className="max-w-2xl">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
                <p className="mt-4 flex flex-wrap gap-x-6">
                  <a href={p.url} className="inline-flex min-h-11 items-center font-medium text-accent underline-offset-4 hover:underline">
                    {p.linkLabel ?? `Visit ${p.name}`}
                    <span aria-hidden="true">&nbsp;→</span>
                  </a>
                  {p.source && (
                    <a
                      href={p.source}
                      className="inline-flex min-h-11 items-center text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
                    >
                      Source on GitHub
                    </a>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
