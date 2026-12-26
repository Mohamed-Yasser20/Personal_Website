import Link from "next/link";
import { Icon } from "@/components/Icon";
import { capabilities } from "@/lib/capabilities";
import { icons } from "@/lib/icons";
import { projectBySlug } from "@/lib/projects";
import { Layers } from "./Layers";
import s from "./Capabilities.module.css";

/** Rows of the timeline on the plan sheet. Widths and offsets live in Capabilities.module.css. */
const PLAN = [
  { label: "Discovery", when: "Week 1" },
  { label: "Scope", when: "Week 2" },
  { label: "Build", when: "Weeks 3–8" },
  { label: "QA", when: "Weeks 9–10" },
  { label: "Launch", when: "Week 11" },
];

/** Columns of the board on the build sheet. */
const BOARD = [
  { title: "To do", cards: 5 },
  { title: "In progress", cards: 4 },
  { title: "Done", cards: 5 },
];

/**
 * The list scrolls on the left; on the right three delivery artefacts (a brief, a plan, a delivery
 * board) lie on top of each other as sheets of cut paper and come apart as each group is read.
 * Everything inside the stage is decoration (aria-hidden); the words next to it carry the meaning.
 */
export function Capabilities() {
  return (
    <section id="capabilities" className={`wrap ${s.capabilities}`} aria-labelledby="capabilities-title">
      <h2 id="capabilities-title" className={s.heading}>
        What I do
      </h2>
      <Layers
        className={s.split}
        stage={
          <div className={s.scene}>
            <div className={`${s.sheet} ${s.build}`} data-sheet="build">
              <p className={s.tab}>Delivery board</p>
              <div className={s.board}>
                {BOARD.map((col) => (
                  <div key={col.title} className={s.column}>
                    <p className={s.colTitle}>{col.title}</p>
                    {Array.from({ length: col.cards }, (_, i) => (
                      <span key={i} className={s.card}>
                        <i />
                        <i />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className={`${s.sheet} ${s.plan}`} data-sheet="plan">
              <p className={s.tab}>The plan</p>
              <ul className={s.timeline}>
                {PLAN.map((row) => (
                  <li key={row.label}>
                    <span className={s.phase}>{row.label}</span>
                    <span className={s.track}>
                      <i />
                    </span>
                    <span className={s.week}>{row.when}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${s.sheet} ${s.brief}`} data-sheet="brief">
              <p className={s.tab}>The brief</p>
              <dl className={s.briefList}>
                <div>
                  <dt>Objective</dt>
                  <dd>
                    <i />
                    <i />
                  </dd>
                </div>
                <div>
                  <dt>In scope</dt>
                  <dd>
                    <i />
                    <i />
                  </dd>
                </div>
                <div>
                  <dt>Out of scope</dt>
                  <dd>
                    <i />
                  </dd>
                </div>
                <div>
                  <dt>Deadline</dt>
                  <dd>
                    <i />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        }
      >
        {capabilities.map((g) => (
          <div key={g.title} className={s.group} data-layer={g.sheet}>
            <h3>{g.title}</h3>
            <p className={s.line}>{g.line}</p>
            <ul className={s.tools}>
              {g.tools.map((t) => (
                <li key={t}>
                  <Icon name={t} className={s.icon} />
                  {icons[t].label}
                </li>
              ))}
            </ul>
            <p className={`quiet ${s.also}`}>{g.also}</p>
            {g.seen.length > 0 && (
              <p className={s.seen}>
                <span className="quiet">See it in </span>
                {g.seen.map((slug, i) => {
                  const project = projectBySlug(slug);
                  return (
                    <span key={slug}>
                      {i > 0 && ", "}
                      {project ? (
                        <Link href={`/work/${project.slug}`}>{project.title}</Link>
                      ) : (
                        <span className={s.todo}>TODO: link a case study here ({slug})</span>
                      )}
                    </span>
                  );
                })}
              </p>
            )}
          </div>
        ))}
      </Layers>
    </section>
  );
}
