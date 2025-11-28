import React from 'react';
import "../Styles/techstack.css";
import {
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiRedux,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMui,
  SiChakraui,
  SiSass,
  SiGit,
  SiFigma,
  SiMongodb,
  SiJavascript
} from 'react-icons/si';

const SkillsModern = () => {
  const skills = [
    { icon: <SiReact />, name: 'React', color: '#61DAFB' },
    { icon: <SiJavascript />, name: 'JavaScript', color: '#F7DF1E' },
    { icon: <SiNextdotjs />, name: 'Next.js', color: '#000000' },
    { icon: <SiRedux />, name: 'Redux Toolkit', color: '#764ABC' },
    { icon: <SiTypescript />, name: 'TypeScript', color: '#3178C6' },
    { icon: <SiNodedotjs />, name: 'Node.js', color: '#339933' },
    { icon: <SiExpress />, name: 'Express.js', color: '#000000' },
    { icon: <SiMongodb />, name: 'MongoDB', color: '#47A248' },
    { icon: <SiSass />, name: 'SCSS', color: '#CC6699' },
    { icon: <SiMui />, name: 'Material UI', color: '#0081CB' },
    { icon: <SiGit />, name: 'Git', color: '#F05032' },
  ];

  return (
    <section className='tech-stacks' id='skills'>
      <div className='heading-section'>
        <h1 className='main-heading'>
          Technical <span className='heading-accent'>Skills</span>
        </h1>
      </div>

      <div className='skills-grid'>
        {skills.map((skill, index) => (
          <div
            key={skill.name}
            className='skill-card'
            style={{
              '--skill-color': skill.color,
              animationDelay: `${index * 0.1}s`
            }}
          >
            <div className='skill-icon' style={{ color: skill.color }}>
              {skill.icon}
            </div>
            <span className='skill-name'>{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsModern;
