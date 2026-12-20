import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { profile } from "../data";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "./BrandIcons";

const terminalScript = [
  { type: "cmd", text: "whoami", pauseAfter: 320 },
  { type: "out", text: "chetna_nagar — B.S. Data Science, IIT Madras", pauseAfter: 280 },
  { type: "cmd", text: "cat status.txt", pauseAfter: 320 },
  { type: "out", text: "Open to internship opportunities", pauseAfter: 280 },
  { type: "cmd", text: "./run_portfolio.sh", pauseAfter: 260 },
  { type: "pair", label: "education", value: "IIT Madras — Data Science", pauseAfter: 120 },
  { type: "pair", label: "stack", value: "Python · FastAPI · React · PostgreSQL", pauseAfter: 120 },
  { type: "pair", label: "focus", value: "Agentic AI · MCP · Full-Stack · ML", pauseAfter: 120 },
  { type: "pair", label: "tools", value: "Docker · LangGraph · Celery · Redis", pauseAfter: 120 },
  { type: "pair", label: "experience", value: "Full-Stack Development Intern", pauseAfter: 120 },
  { type: "pair", label: "leetcode", value: "350+ Problems Solved", pauseAfter: 180 },
  { type: "prompt", text: "", pauseAfter: 0 },
];

function getLineLength(line) {
  return line.type === "pair" ? line.label.length + 1 + line.value.length : line.text.length;
}

function TerminalLine({ line, isCurrent }) {
  if (line.type === "pair") {
    const labelLength = line.label.length;
    const labelProgress = Math.min(line.progress, labelLength);
    const showColon = line.progress > labelLength;
    const valueProgress = Math.max(0, line.progress - labelLength - 1);
    const cursorOnLabel = line.progress <= labelLength + 1;

    return (
      <div className="terminal__row">
        <span className="terminal__key">
          {line.label.slice(0, labelProgress)}
          {showColon && ":"}
          {isCurrent && cursorOnLabel && <span className="terminal__cursor" aria-hidden="true" />}
        </span>
        <span className="terminal__val">
          {line.value.slice(0, valueProgress)}
          {isCurrent && !cursorOnLabel && <span className="terminal__cursor" aria-hidden="true" />}
        </span>
      </div>
    );
  }

  return (
    <div className={`terminal__line terminal__line--${line.type}`}>
      {line.type !== "out" && <span className="terminal__prompt">➜ ~ </span>}
      {line.text.slice(0, line.progress)}
      {isCurrent && <span className="terminal__cursor" aria-hidden="true" />}
    </div>
  );
}

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState([]);
  const [typingComplete, setTypingComplete] = useState(false);

  useEffect(() => {
    let active = true;
    let timeoutId;
    let lineIndex = 0;
    let characterIndex = 0;
    setVisibleLines([]);
    setTypingComplete(false);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleLines(terminalScript.map((line) => ({ ...line, progress: getLineLength(line) })));
      setTypingComplete(true);
      return undefined;
    }

    const typeNextLine = () => {
      if (!active) return;
      if (lineIndex >= terminalScript.length) {
        setTypingComplete(true);
        return;
      }

      const line = terminalScript[lineIndex];
      setVisibleLines((current) => [...current, { ...line, progress: 0 }]);
      characterIndex = 0;

      if (line.type === "prompt" || getLineLength(line) === 0) {
        lineIndex += 1;
        timeoutId = window.setTimeout(typeNextLine, line.pauseAfter ?? 120);
        return;
      }

      typeNextCharacter();
    };

    const typeNextCharacter = () => {
      if (!active) return;
      const line = terminalScript[lineIndex];
      characterIndex += 1;
      setVisibleLines((current) =>
        current.map((visibleLine, index) =>
          index === current.length - 1 ? { ...visibleLine, progress: characterIndex } : visibleLine,
        ),
      );

      if (characterIndex < getLineLength(line)) {
        timeoutId = window.setTimeout(typeNextCharacter, 25 + Math.floor(Math.random() * 16));
        return;
      }

      lineIndex += 1;
      timeoutId = window.setTimeout(typeNextLine, line.pauseAfter);
    };

    timeoutId = window.setTimeout(typeNextLine, 350);
    return () => {
      active = false;
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <div className="eyebrow">Software Engineering · Agentic AI · AI/ML · Data Science</div>
          <h1 className="hero__title">
            Hi, I&apos;m <span className="hero__name">{profile.name}</span>.
            <br />
            I build <span className="hero__accent hero__accent--teal">software</span> and
            <br />
            intelligent <span className="hero__accent hero__accent--amber">systems</span>.
          </h1>
          <p className="hero__sub">
            B.S. Data Science student at <strong>IIT Madras</strong> with hands-on full-stack development
            experience. I build intelligent, reliable, and production-oriented applications using Agentic AI,
            Machine Learning, and modern software engineering technologies.
          </p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn--text">
              Get in Touch
            </a>
          </div>
          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
              <LeetcodeIcon size={18} />
            </a>
          </div>
        </div>

        <div className="hero__terminal" role="region" aria-label="Terminal profile summary">
          <div className="terminal">
            <div className="terminal__bar">
              <span className="terminal__dot terminal__dot--r" />
              <span className="terminal__dot terminal__dot--y" />
              <span className="terminal__dot terminal__dot--g" />
              <span className="terminal__title mono">chetna@iitm — zsh</span>
            </div>
            <div className="terminal__body mono" aria-live="off">
              {visibleLines.slice(0, 5).map((line, index) => (
                <TerminalLine
                  key={`${line.type}-${index}`}
                  line={line}
                  isCurrent={
                    index === visibleLines.length - 1 && (!typingComplete || line.type === "prompt")
                  }
                />
              ))}
              <div
                className={`terminal__result${visibleLines.length <= 5 ? " terminal__result--pending" : ""}`}
              >
                {visibleLines.slice(5).map((line, index) => (
                  <TerminalLine
                    key={`${line.type}-${index + 5}`}
                    line={line}
                    isCurrent={
                      index + 5 === visibleLines.length - 1 && (!typingComplete || line.type === "prompt")
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
        <ArrowDown size={16} />
      </a>

      <style>{`
        .hero {
          position: relative;
          display: flex;
          align-items: center;
          padding-top: 82px;
          padding-bottom: 38px;
          overflow: hidden;
        }
        .hero__glow {
          position: absolute;
          top: -10%;
          right: -10%;
          width: 560px;
          height: 560px;
          background: radial-gradient(circle, rgba(78,201,176,0.10), transparent 65%);
          filter: blur(20px);
          z-index: 0;
        }
        .hero__grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(24px, 4vw, 48px);
          align-items: center;
        }
        .hero__title {
          font-size: clamp(34px, 5vw, 56px);
          line-height: 1.12;
          font-weight: 600;
          letter-spacing: -0.02em;
          margin-bottom: 18px;
        }
        .hero__name { color: var(--text); }
        .hero__accent--teal { color: var(--teal); }
        .hero__accent--amber { color: var(--amber); }
        .hero__sub {
          color: var(--text-dim);
          font-size: 16px;
          max-width: 480px;
          margin-bottom: 24px;
        }
        .hero__sub strong { color: var(--text); font-weight: 600; }
        .hero__actions {
          display: flex;
          gap: 14px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }
        .btn {
          font-family: var(--font-body);
          font-size: 14px;
          padding: 13px 24px;
          border-radius: 7px;
          display: inline-flex;
          align-items: center;
          transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
        }
        .btn--primary {
          background: var(--amber);
          color: #14120a;
          font-weight: 600;
        }
        .btn--primary:hover { transform: translateY(-2px); }
        .btn--ghost {
          border: 1px solid var(--line);
          color: var(--text);
        }
        .btn--ghost:hover { border-color: var(--teal); color: var(--teal); transform: translateY(-2px); }
        .btn--text { color: var(--text-dim); padding-inline: 8px; }
        .btn--text:hover { color: var(--amber); }
        .hero__social {
          display: flex;
          gap: 18px;
          color: var(--text-dim);
        }
        .hero__social a { transition: color 0.15s ease; }
        .hero__social a:hover { color: var(--amber); }

        .terminal {
          background: var(--bg-card);
          border: 1px solid var(--line);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 30px 60px -20px rgba(0,0,0,0.5);
        }
        .terminal__bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--line);
          background: var(--bg-raised);
        }
        .terminal__dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .terminal__dot--r { background: #ff5f56; }
        .terminal__dot--y { background: #ffbd2e; }
        .terminal__dot--g { background: #27c93f; }
        .terminal__title { margin-left: 10px; font-size: 12px; color: var(--text-faint); }
        .terminal__body {
          padding: 22px 20px;
          font-size: 14px;
          height: 460px;
          color: var(--text-dim);
          overflow: hidden;
        }
        .terminal__line { margin-bottom: 10px; white-space: pre-wrap; word-break: break-word; }
        .terminal__line--cmd { color: var(--text); }
        .terminal__line--out { color: var(--teal); padding-left: 4px; }
        .terminal__prompt { color: var(--violet); }
        .terminal__cursor {
          display: inline-block;
          width: 8px;
          height: 16px;
          background: var(--amber);
          margin-left: 2px;
          vertical-align: middle;
          animation: blink 1s step-end infinite;
        }
        @keyframes blink { 50% { opacity: 0; } }
        .terminal__result {
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px dashed var(--line);
        }
        .terminal__result--pending { visibility: hidden; }
        .terminal__row {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13px;
          margin-bottom: 8px;
        }
        .terminal__key { color: var(--blue); flex: 0 0 96px; }
        .terminal__val { color: var(--text-dim); min-width: 0; flex: 1; overflow-wrap: anywhere; }

        .hero__scroll {
          position: absolute;
          bottom: 12px;
          left: 50%;
          transform: translateX(-50%);
          color: var(--text-faint);
          border: 1px solid var(--line);
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: floaty 2.2s ease-in-out infinite;
        }
        @keyframes floaty {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, 6px); }
        }

        @media (max-width: 860px) {
          .hero { padding-top: 88px; padding-bottom: 44px; }
          .hero__grid { grid-template-columns: 1fr; gap: 28px; }
          .hero__copy, .hero__terminal { max-width: 720px; width: 100%; }
          .hero__scroll { display: none; }
        }
        @media (max-width: 520px) {
          .hero { padding-top: 82px; padding-bottom: 32px; }
          .hero__grid { gap: 22px; }
          .hero__title { font-size: clamp(30px, 9vw, 42px); }
          .hero__sub { font-size: 15px; }
          .hero__actions { gap: 8px; margin-bottom: 20px; }
          .btn { padding: 11px 14px; font-size: 12px; }
          .terminal__body { height: 520px; padding: 16px 14px; font-size: 11px; }
          .terminal__row { font-size: 11px; }
          .terminal__key { flex-basis: 76px; }
        }
      `}</style>
    </section>
  );
}
