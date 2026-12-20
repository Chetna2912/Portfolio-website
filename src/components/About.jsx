import { GraduationCap } from "lucide-react";
import { about, achievements, education } from "../data";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="eyebrow">about</div>
        <h2 className="section-title">Building useful systems from data, models, and code.</h2>
        <p className="section-sub">
          A B.S. Data Science student interested in full-stack engineering, machine learning, and reliable AI products.
        </p>

        <div className="about__grid">
          <div className="about__text">
            {about.summary.map((p, i) => (
              <p key={i} className="about__para">
                {p}
              </p>
            ))}

            <div className="about__edu">
              <div className="about__edu-icon">
                <GraduationCap size={20} />
              </div>
              <div>
                <div className="about__edu-degree">{education[0].qualification} in {education[0].field}</div>
                <div className="about__edu-institute">{education[0].institution}</div>
              </div>
            </div>
          </div>

          <div className="about__stats">
            {achievements.map((h) => (
              <div key={h.label} className="stat-card">
                <div className="stat-card__value">{h.value}</div>
                <div className="stat-card__label">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about__grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 36px;
          align-items: start;
        }
        .about__para {
          color: var(--text-dim);
          font-size: 16px;
          margin-bottom: 14px;
          max-width: 560px;
        }
        .about__edu {
          margin-top: 20px;
          display: flex;
          gap: 16px;
          padding: 22px;
          background: var(--bg-card);
          border: 1px solid var(--line);
          border-radius: 10px;
          border-left: 3px solid var(--teal);
        }
        .about__edu-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: rgba(78,201,176,0.12);
          color: var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .about__edu-degree {
          font-weight: 600;
          font-size: 16px;
          margin-bottom: 4px;
        }
        .about__edu-institute {
          color: var(--amber);
          font-size: 13px;
          margin-bottom: 2px;
        }
        .about__stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-content: start;
          gap: 12px;
        }
        .stat-card {
          background: var(--bg-card);
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 18px 16px;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .stat-card:hover {
          border-color: var(--amber);
          transform: translateY(-3px);
        }
        .stat-card__value {
          font-size: 22px;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 6px;
        }
        .stat-card__label {
          font-size: 13px;
          color: var(--text-dim);
          margin-bottom: 8px;
        }
        @media (max-width: 860px) {
          .about__grid { grid-template-columns: 1fr; gap: 24px; }
        }
      `}</style>
    </section>
  );
}
