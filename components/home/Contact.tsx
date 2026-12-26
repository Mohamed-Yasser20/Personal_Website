import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/lib/icons";
import { nav, site } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";
import { StartProject } from "./StartProject";
import s from "./Contact.module.css";

/** The handle shown beside a profile row, taken from the URL Yasser writes in lib/site.ts. */
const handleOf = (url: string) => {
  const tail = url.replace(/\/+$/, "").split("/").filter(Boolean).pop() ?? "";
  return url.includes("linkedin.com") ? `in/${tail}` : tail;
};

const ways: { icon: IconName; label: string; text: string; href: string }[] = [];
if (site.linkedin) ways.push({ icon: "linkedin", label: "LinkedIn", text: handleOf(site.linkedin), href: site.linkedin });
if (site.github) ways.push({ icon: "github", label: "GitHub", text: handleOf(site.github), href: site.github });

export function Contact() {
  const [first, last] = site.fullName.split(" ");
  return (
    <div data-tone="night" className={s.contact}>
      <section id="contact" className={`wrap ${s.inner}`} aria-labelledby="contact-title">
        <h2 id="contact-title">Start a project</h2>
        <div className={s.columns}>
          <StartProject />
          <div className={s.direct}>
            {/* TODO (spec §15 item 26): Yasser has not said what he is open to. Replace this line with his availability sentence. */}
            <p>TODO: availability sentence</p>
            <a className={s.mail} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <CopyEmail email={site.email} />
            {ways.length > 0 && (
              <ul className={s.ways}>
                {ways.map((w) => (
                  <li key={w.label}>
                    <a href={w.href} target="_blank" rel="noopener noreferrer">
                      <Icon name={w.icon} className={s.icon} />
                      <span>{w.label}</span>
                      <span className="quiet">{w.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
      <footer className={s.foot}>
        <div className={`wrap ${s.end}`}>
          <p className="quiet">
            {site.fullName}, {site.city}
          </p>
          <nav aria-label="Footer">
            {nav.map((n) => (
              <Link key={n.id} href={`/#${n.id}`}>
                {n.label}
              </Link>
            ))}
            <a href={site.cv} download>
              Download CV
            </a>
          </nav>
        </div>
        {/* The ground rises into these letters (components/land.ts). Without WebGL they are plain text. */}
        <p className={s.word} data-ground-word aria-hidden="true">
          <span data-line>{first}</span> <span data-line>{last}</span>
        </p>
      </footer>
    </div>
  );
}
