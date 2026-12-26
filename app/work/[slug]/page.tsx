import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clip } from "@/components/Clip";
import { Contact } from "@/components/home/Contact";
import { Glow } from "@/components/work/Glow";
import { lookOf, projectBySlug, projects, type Shot } from "@/lib/projects";
import s from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: {
      title: `${p.title}, by Mohamed Yasser`,
      description: p.summary,
      url: `/work/${p.slug}`,
      images: p.shots[0] ? [p.shots[0].src] : undefined,
    },
  };
}

function Picture({ shot }: { shot: Shot }) {
  return (
    <figure className={s.shot}>
      <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(max-width: 1440px) 92vw, 1296px" quality={88} />
      {shot.caption && <figcaption className="quiet">{shot.caption}</figcaption>}
    </figure>
  );
}

export default async function ProjectPage({ params }: Props) {
  const p = projectBySlug((await params).slug);
  if (!p) notFound();
  const next = projects.length > 1 ? projects[(projects.indexOf(p) + 1) % projects.length] : null;
  const [first, ...others] = p.shots;
  const canLink = !p.confidential;

  return (
    <>
      <main id="main">
        {/* data-tone is for the nav bar above it; the ground around the sheet stays paper. */}
        <div data-tone={p.look.dark ? "night" : "paper"} data-ground="paper" className={s.stage}>
          <Glow color={p.look.glow} />
          <header className={`look ${s.open}`} style={lookOf(p)}>
            <h1>{p.title}</h1>
            <div className={s.about}>
              <p className={s.kind}>{p.kind}</p>
              <p className={s.intro}>{p.intro}</p>
              <dl className={s.facts}>
                <div>
                  <dt>Role</dt>
                  <dd>{p.role}</dd>
                </div>
                <div>
                  <dt>Client</dt>
                  <dd>{p.client}</dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>{p.team}</dd>
                </div>
                <div>
                  <dt>Duration</dt>
                  <dd>{p.duration}</dd>
                </div>
              </dl>
              <p className={`quiet ${s.stack}`}>{p.stack.join(", ")}</p>
              <div className={`row ${s.links}`}>
                {canLink && p.live && (
                  <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">
                    Open the site
                  </a>
                )}
                {canLink && p.deck && (
                  <a className={p.live ? "btn line" : "btn"} href={p.deck} target="_blank" rel="noopener noreferrer">
                    See the deck
                  </a>
                )}
              </div>
              {p.confidential && <p className={`quiet ${s.permission}`}>Client work, shown with permission.</p>}
            </div>
            <div className={s.media} data-blank={!p.clip && !first ? "" : undefined}>
              {p.clip ? (
                <Clip {...p.clip} />
              ) : first ? (
                <Image src={first.src} width={first.width} height={first.height} alt={first.alt} sizes="(max-width: 900px) 100vw, 62vw" quality={88} preload />
              ) : (
                <div className={s.blank} aria-hidden="true" />
              )}
            </div>
          </header>
        </div>

        <div data-tone="paper">
          {p.outcome.length > 0 && (
            <section className={`wrap ${s.outcome}`} aria-labelledby="outcome-title">
              <h2 id="outcome-title">Outcome</h2>
              <dl>
                {p.outcome.map((o) => (
                  <div key={o.label}>
                    <dt className="quiet">{o.label}</dt>
                    <dd>{o.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className={`wrap ${s.did}`} aria-labelledby="did-title">
            <div className={s.didAside}>
              {p.scope.length > 0 && (
                <div className={s.scope}>
                  <p className={s.scopeLabel}>In scope</p>
                  <ul>
                    {p.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              <h2 id="did-title">What I did</h2>
            </div>
            <ul className={s.didList}>
              {p.did.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>

          {others.length > 0 && (
            <div className={`wrap ${s.shots}`}>
              {others.map((o) => (
                <Picture key={o.src} shot={o} />
              ))}
            </div>
          )}

          <nav className={`wrap ${s.next}`} aria-label="Next project">
            {next && (
              <Link href={`/work/${next.slug}`} className={`look ${s.nextCard}`} style={lookOf(next)}>
                <span className="quiet">Next project</span>
                <span className={s.nextTitle}>{next.title}</span>
                <span>{next.kind}</span>
              </Link>
            )}
            <Link className="btn line" href="/#work">
              All projects
            </Link>
          </nav>
        </div>
      </main>
      <Contact />
    </>
  );
}
