import { FaAws } from 'react-icons/fa';
import { TbApi, TbSql } from 'react-icons/tb';
import {
  SiHtml5, SiCss3, SiJavascript, SiReact, SiTypescript, SiNextdotjs, SiSass,
  SiGithub, SiGit, SiVite, SiNodedotjs, SiRedis, SiDocker, SiPython,
  SiMongodb, SiPostgresql, SiPostman,
} from 'react-icons/si';

export const skillRows = [
  [
    ['HTML5', SiHtml5, '#e44d26'], ['CSS3', SiCss3, '#1672b6'],
    ['JavaScript', SiJavascript, '#f7df1e'], ['React', SiReact, '#61dafb'],
    ['TypeScript', SiTypescript, '#3178c6'], ['Next.js', SiNextdotjs, '#fff'],
    ['Sass', SiSass, '#cf649a'], ['GitHub', SiGithub, '#fff'],
    ['Vite', SiVite, '#a577ff'], ['Git', SiGit, '#f05032'],
  ],
  [
    ['Node.js', SiNodedotjs, '#76bd51'], ['Redis', SiRedis, '#ff4438'],
    ['Docker', SiDocker, '#2496ed'], ['Python', SiPython, '#ffd343'],
    ['MongoDB', SiMongodb, '#47a248'], ['PostgreSQL', SiPostgresql, '#629bc5'],
    ['SQL', TbSql, '#66ccff'], ['Postman', SiPostman, '#ff6c37'],
    ['REST APIs', TbApi, '#ad99ff'], ['AWS', FaAws, '#ff9900'],
  ],
] as const;

export function SkillRows() {
  return (
    <div className="marquee-section__rows">
      {skillRows.map((skills, row) => (
        <div className="marquee-section__row" key={row}>
          {[0, 1, 2].map(copy => (
            <div key={copy} aria-hidden={copy !== 0}
              className={`marquee-section__track marquee-section__track--${row ? 'right' : 'left'}`}>
              {skills.map(([name, Icon, color]) => (
                <span key={name} className="marquee-section__medallion"
                  role="img" aria-label={name} title={name} style={{ '--brand': color } as React.CSSProperties}>
                  <Icon aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
