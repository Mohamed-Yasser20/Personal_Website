import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Clip } from "@/components/Clip";
import { lookOf, projects, type Project } from "@/lib/projects";
import { smallBuilds } from "@/lib/site";
import { Stack } from "./Stack";
import s from "./Projects.module.css";

const cards = projects.filter((p) => p.featured);

type MoreItem = {
  title: string;
  text: string;
  href: string;
  image?: string;
  width?: number;
  height?: number;
  /** Case studies stay inside the app; small builds link out. */
  internal: boolean;
};

const more: MoreItem[] = [
  ...projects
    .filter((p) => !p.featured)
    .map((p) => ({
      title: p.title,
      text: p.summary,
      href: `/work/${p.slug}`,
      image: p.shots[0]?.src,
      width: p.shots[0]?.width,
      height: p.shots[0]?.height,
      internal: true,
    })),
  ...smallBuilds.map((b) => ({ title: b.title, text: b.text, href: b.href, image: b.image, width: b.width, height: b.height, internal: false })),
];

function Media({ p }: { p: Project }) {
  if (p.clip) return <Clip {...p.clip} />;
  // No clip and no screenshots yet: a plain panel in the project's colour, never a broken image.
  if (!p.shots.length) return <div className={s.plain} aria-hidden="true" />;
  return (
    <div className={s.strip} style={{ "--n": Math.min(2, p.shots.length) } as CSSProperties}>
      {p.shots.slice(0, 2).map((shot) => (
        <Image key={shot.src} src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(max-width: 900px) 92vw, 860px" quality={88} />
      ))}
    </div>
  );
}

/** One row of "More work": same markup whether it opens a case study or leaves the site. */
function MoreRow({ b }: { b: MoreItem }) {
  const body = (
    <>
      <span className={s.name}>{b.title}</span>
      <span className="quiet">{b.text}</span>
      {b.image && b.width && b.height && (
        <span className={s.thumb}>
          <Image src={b.image} width={b.width} height={b.height} alt="" sizes="(max-width: 700px) 40vw, 320px" />
        </span>
      )}
    </>
  );
  return (
    <li>{b.internal ? <Link href={b.href}>{body}</Link> : <a href={b.href}>{body}</a>}</li>
  );
}

export function Projects() {
  return (
    <section id="work" className={s.work} data-tone="paper" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title" className="sr">
          Work
        </h2>
        {cards.length > 0 && (
          <Stack className={s.stack}>
            {cards.map((p, i) => (
              <article
                key={p.slug}
                className={`look ${s.card}`}
                data-card
                data-glow={p.look.glow}
                style={{ ...lookOf(p), "--i": Math.min(i, 5) } as CSSProperties}
              >
                <header className={s.head}>
                  <h3>
                    <Link href={`/work/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p>{p.kind}</p>
                </header>
                <div className={s.text}>
                  <p className={s.summary}>{p.summary}</p>
                  <p className={`quiet ${s.made}`}>{p.stack.join(", ")}</p>
                  <div className={`row ${s.links}`}>
                    <Link className="btn" href={`/work/${p.slug}`}>
                      Read the case study<span className="sr">: {p.title}</span>
                    </Link>
                    {!p.confidential && p.live && (
                      <a className="btn line" href={p.live} target="_blank" rel="noopener noreferrer">
                        Open the site<span className="sr">: {p.title}</span>
                      </a>
                    )}
                    {!p.confidential && !p.live && p.deck && (
                      <a className="btn line" href={p.deck} target="_blank" rel="noopener noreferrer">
                        See the deck<span className="sr">: {p.title}</span>
                      </a>
                    )}
                  </div>
                  {p.confidential && <p className={`quiet ${s.permission}`}>Client work, shown with permission.</p>}
                </div>
                <div className={s.media}>
                  <Media p={p} />
                </div>
              </article>
            ))}
          </Stack>
        )}
        {more.length > 0 && (
          <div className={s.more}>
            <h2>More work</h2>
            <ul>
              {more.map((b) => (
                <MoreRow key={b.href + b.title} b={b} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
