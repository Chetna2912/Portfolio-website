import {
  Brain,
  Boxes,
  Code2,
  Database,
  LayoutGrid,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { skillGroups } from "../data";

const skillIcons = [Code2, Brain, Sparkles, Server, LayoutGrid, Database, Boxes, Wrench];

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="eyebrow">skills</div>
        <h2 className="section-title" id="skills-title">Technical skills.</h2>
        <p className="section-sub">
          Tools and practices I use to build reliable, data-driven applications across the stack.
        </p>

        <div className="skills__grid">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[index];
            return (
              <article key={group.title} className="skill-card">
                <div className="skill-card__head">
                  <span className="skill-card__icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <h3 className="skill-card__title">{group.title}</h3>
                </div>
                <ul className="skill-card__tags">
                  {group.items.map((item) => <li key={item} className="skill-tag">{item}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .skills__grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }
        .skill-card {
          min-width: 0;
          padding: 18px;
          border: 1px solid var(--line);
          border-radius: 9px;
          background: var(--bg-card);
          transition: border-color 250ms ease, box-shadow 250ms ease;
        }
        .skill-card:hover {
          border-color: var(--amber);
          box-shadow: 0 0 14px rgba(242, 193, 78, 0.12);
        }
        .skill-card:hover .skill-card__icon,
        .skill-card:hover .skill-card__title {
          color: var(--text);
        }
        .skill-card__head {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }
        .skill-card__icon {
          display: inline-flex;
          color: var(--teal);
          transition: color 250ms ease;
        }
        .skill-card__title {
          font-size: 15px;
          font-weight: 600;
          transition: color 250ms ease;
        }
        .skill-card__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .skill-tag {
          padding: 5px 8px;
          border: 1px solid var(--line);
          border-radius: 5px;
          background: var(--bg-raised);
          color: var(--text-dim);
          font-family: var(--font-mono);
          font-size: 10.5px;
          line-height: 1.4;
          transition: border-color 250ms ease, color 250ms ease, box-shadow 250ms ease;
        }
        .skill-tag:hover {
          border-color: var(--amber);
          color: var(--text);
          box-shadow: 0 0 10px rgba(242, 193, 78, 0.12);
        }
        @media (max-width: 720px) {
          .skills__grid { grid-template-columns: 1fr; gap: 10px; }
          .skill-card { padding: 15px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .skill-card,
          .skill-card__icon,
          .skill-card__title,
          .skill-tag { transition: none; }
        }
      `}</style>
    </section>
  );
}
