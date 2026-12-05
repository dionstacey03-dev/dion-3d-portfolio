import './TechOrbit.css';

interface TechOrbitProps {
  theme: 'dark' | 'light';
}

const TECH_ITEMS = [
  { name: 'Python', x: 13, y: 27, tone: 'cyan' },
  { name: 'React', x: 29, y: 15, tone: 'blue' },
  { name: 'FastAPI', x: 49, y: 11, tone: 'violet' },
  { name: 'Ollama', x: 70, y: 19, tone: 'cyan' },
  { name: 'Llama 3', x: 87, y: 34, tone: 'violet' },
  { name: 'MySQL', x: 82, y: 70, tone: 'blue' },
  { name: 'JavaScript', x: 65, y: 84, tone: 'cyan' },
  { name: 'Git', x: 44, y: 88, tone: 'violet' },
  { name: 'Java', x: 23, y: 77, tone: 'blue' },
  { name: 'Vite', x: 9, y: 58, tone: 'violet' },
  { name: 'Tailwind', x: 36, y: 35, tone: 'cyan' },
  { name: 'LLaVA', x: 72, y: 47, tone: 'blue' },
];

export function TechOrbit({ theme }: TechOrbitProps) {
  return (
    <div
      className={`tech-constellation tech-constellation--${theme}`}
      role="img"
      aria-label="Technology constellation: Python, React, FastAPI, Ollama, Llama 3, MySQL, JavaScript, Git, Java, Vite, Tailwind, and LLaVA."
    >
      <div className="tech-constellation__ambient tech-constellation__ambient--one" />
      <div className="tech-constellation__ambient tech-constellation__ambient--two" />
      <div className="tech-constellation__orbit tech-constellation__orbit--outer" />
      <div className="tech-constellation__orbit tech-constellation__orbit--middle" />
      <div className="tech-constellation__orbit tech-constellation__orbit--inner" />

      <svg className="tech-constellation__connections" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
        {TECH_ITEMS.map((item) => (
          <line key={item.name} x1="500" y1="176" x2={item.x * 10} y2={item.y * 3.6} />
        ))}
      </svg>

      <div className="tech-constellation__core" aria-hidden="true">
        <div className="tech-constellation__core-ring" />
        <div className="tech-constellation__core-orb"><span>DS</span></div>
        <div className="tech-constellation__core-label">ENGINEERING CORE</div>
      </div>

      {TECH_ITEMS.map((item, index) => (
        <div
          key={item.name}
          className={`tech-constellation__node tech-constellation__node--${item.tone}`}
          style={{ left: `${item.x}%`, top: `${item.y}%`, animationDelay: `${index * -0.37}s` }}
        >
          <span className="tech-constellation__node-dot" />
          <span className="tech-constellation__node-label">{item.name}</span>
        </div>
      ))}

      <div className="tech-constellation__caption">
        <span className="tech-constellation__live-dot" />
        INTERACTIVE 3D SKILL CONSTELLATION
        <span className="tech-constellation__caption-line" />
      </div>
    </div>
  );
}
