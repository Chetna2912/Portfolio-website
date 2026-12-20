import { Award, ExternalLink } from "lucide-react";
import { achievements, certifications } from "../data";

export default function Certifications() {
  return (
    <section id="credentials" className="section" aria-labelledby="credentials-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Credentials</p>
          <h2 className="section-title" id="credentials-title">Learning, practice, and progress.</h2>
        </div>

        <div className="credentials__grid">
          <div>
            <h3 className="subsection-title">Certifications &amp; courses</h3>
            <ul className="certification-list">
              {certifications.map((certification) => (
                <li className="certification-card" key={certification.name}>
                  <span className="certification-card__icon"><Award size={18} aria-hidden="true" /></span>
                  <div>
                    <h4>{certification.name}</h4>
                    <p>{certification.platform}</p>
                  </div>
                  <a href={certification.url} target="_blank" rel="noopener noreferrer">
                    {certification.linkLabel}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="subsection-title">Selected achievements</h3>
            <ul className="achievement-list">
              {achievements.map((achievement) => (
                <li className="achievement-card" key={achievement.label}>
                  <strong>{achievement.value}</strong>
                  <span>{achievement.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
