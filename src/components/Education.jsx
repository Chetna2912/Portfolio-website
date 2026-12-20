import { GraduationCap } from "lucide-react";
import { education } from "../data";

export default function Education() {
  return (
    <section id="education" className="section section--tint" aria-labelledby="education-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Education</p>
          <h2 className="section-title" id="education-title">Learning through data and technology.</h2>
        </div>

        <div className="education__grid">
          {education.map((item) => (
            <article className="education-card" key={item.institution}>
              <span className="education-card__icon"><GraduationCap size={19} aria-hidden="true" /></span>
              <div>
                <h3>{item.institution}</h3>
                <p>{item.qualification}</p>
                {item.field && <p className="education-card__field">{item.field}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
