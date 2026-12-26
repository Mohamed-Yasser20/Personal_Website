import { facts, site } from "@/lib/site";
import { LitText } from "./LitText";
import s from "./About.module.css";

export function About() {
  return (
    <section id="about" className={`wrap section ${s.about}`} aria-labelledby="about-title">
      <h2 id="about-title" className="sr">
        About
      </h2>
      <LitText
        className={s.statement}
        text="I’m a technical project manager in Cairo. I take a client’s idea, turn it into a plan a team can build, and stay on it until it ships."
      />
      <div className={s.lower}>
        <dl className={s.facts}>
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="quiet">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className={`row ${s.actions}`}>
          <a className="btn" href="#contact">
            Get in touch
          </a>
          <a className="btn line" href={site.cv} download>
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
