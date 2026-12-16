import { useEffect, useState } from 'react';
import { projectDetails } from './projectDetails.js';

const projects = [
  {
    number: '01',
    title: 'PomunCulus',
    type: 'TEAM PROJECT · 3D ACTION SURVIVAL',
    detail: '원소 기반 포션 제작과 상태 이상 기반 채집 시스템을 구현한 액션 생존 게임입니다.',
    skills: ['Unity', 'C#', 'ScriptableObject'],
    theme: 'potion',
    image: 'https://raw.githubusercontent.com/habinsong0311-web/Pomunculus/main/Assets/KMS/Sprites/Title/Title_Pomunculus_1920x1080.png',
    imageNote: '프로젝트 저장소의 타이틀 이미지',
    github: 'https://github.com/habinsong0311-web/Pomunculus',
    highlights: ['원소 기반 포션 제작·조합 기록', '상태 이상 기반 채집·드롭', '인벤토리·포션 단축 슬롯'],
  },
  {
    number: '02',
    title: 'Dragon Slayer',
    type: 'TEAM PROJECT · 3D CO-OP BOSS RAID',
    detail: '드래곤의 공격 패턴과 협동 기믹이 중심인 3D 백뷰 보스 레이드 게임입니다.',
    skills: ['Unity', 'C#', 'Photon PUN'],
    theme: 'dragon',
    github: 'https://github.com/habinsong0311-web/BossRaid',
    highlights: ['드래곤 보스 AI 및 스킬 선택', '공격 패턴·예고·피격 판정', '제단 파괴 협동 기믹'],
  },
  {
    number: '03',
    title: 'Card Game',
    type: 'PERSONAL PROJECT · 2D TURN-BASED STRATEGY',
    detail: '상황에 따라 행동을 선택하는 적 AI와 덱 편집 기능을 구현한 턴제 카드 게임입니다.',
    skills: ['Unity', 'C#', 'ScriptableObject'],
    theme: 'card',
    image: 'https://raw.githubusercontent.com/habinsong0311-web/CardGame/main/Assets/AiImage/Battle.png',
    imageNote: '프로젝트 저장소의 전투 이미지 에셋',
    github: 'https://github.com/habinsong0311-web/CardGame',
    highlights: ['전장 상태 기반 적 AI', 'Dictionary 캐싱을 통한 불필요한 계산 감소', '덱 편집 및 카드 데이터 관리'],
  },
];

const nav = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
];

function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <button className={`project-visual ${project.theme} ${project.image ? 'has-image' : ''}`} onClick={() => onOpen(project)} aria-label={`${project.title} 상세 보기`}>
        {project.image && <img className="project-cover" src={project.image} loading="lazy" alt={`${project.title} 프로젝트 이미지`} />}
        <span className="visual-label">{project.number} / SELECTED WORK</span>
        <span className="visual-title">{project.title}</span>
        <span className="visual-arrow" aria-hidden="true">↗</span>
      </button>
      <div className="project-meta">
        <div>
          <p className="eyebrow">{project.type}</p>
          <h3>{project.title}</h3>
          <p>{project.detail}</p>
        </div>
        <button className="text-button" onClick={() => onOpen(project)}>자세히 보기 <span aria-hidden="true">↗</span></button>
      </div>
    </article>
  );
}

function App() {
  const [selected, setSelected] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Browsers may block access to localStorage.
    }
    return 'dark';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Theme switching still works without storage access.
    }
  }, [theme]);
  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);
  return (
    <>
      <header className="site-header">
        <a href="#home" className="brand">HABIN<span className="brand-dot">.</span>SONG</a>
        <nav aria-label="주 메뉴">{nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
            title={theme === 'dark' ? '라이트 모드' : '다크 모드'}
            aria-pressed={theme === 'dark'}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
            <span className="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <a className="header-contact" href="mailto:habinsong0311@gmail.com">Get in touch ↗</a>
        </div>
      </header>

      <main>
        <section className="hero hero-intro" id="home">
          <div className="wrap hero-intro-inner">
            <div className="hero-intro-content">
              <p className="hero-portfolio-label">PORTFOLIO</p>
              <div className="hero-name-line">
                <h1>송하빈</h1>
                <span>SONG HABIN</span>
              </div>
              <p className="hero-intro-role">문제의 원인을 분석하고 개선하는<br className="mobile-break" /> Unity 클라이언트 개발자</p>
              <div className="hero-intro-links" aria-label="프로필 링크">
                <a href="https://github.com/habinsong0311-web" target="_blank" rel="noreferrer" className="hero-github-link">GitHub ↗</a>
                <a href="mailto:habinsong0311@gmail.com" className="hero-email-link">이메일</a>
              </div>
            </div>
            <a className="hero-intro-scroll" href="#about" aria-label="소개 섹션으로 이동">SCROLL DOWN <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="section about-spotlight" id="about">
          <div className="wrap about-spotlight-inner">
            <p className="about-label">01 / ABOUT ME</p>
            <h2>자기소개</h2>
            <div className="about-summary">
              <p>Unity와 C#을 기반으로 개인 및 팀 프로젝트를 개발하며, 게임 시스템의 흐름과 구조를 고민해 왔습니다. 기능을 구현하는 것에 그치지 않고, 문제의 원인을 파악해 개선하는 과정을 중요하게 생각합니다.</p>
              <p>Card Game에서는 적 AI의 공격 후보를 캐싱해 반복 계산을 줄였고, Dragon Slayer에서는 보스 개발과 네트워크 구현을 함께 맡아 팀의 핵심 기능을 완성했습니다.</p>
            </div>
            <a className="about-letter-button" href="./letter.html#자기소개">자기소개서 <span aria-hidden="true">›</span></a>
          </div>
        </section>

        <section className="section wrap skill-section" id="skills">
          <div className="section-title-row skills-heading">
            <div>
              <p className="eyebrow">02 / TECH STACK</p>
              <h2>Skills <span className="skills-amp">&</span> Tools<span className="skills-period">.</span></h2>
              <p className="skills-intro">Unity 게임 제작에 사용하는 기술과 협업 도구를 분야별로 정리했습니다.</p>
            </div>
            <span className="skills-count">FOUR CATEGORIES&nbsp; / &nbsp;01 — 04</span>
          </div>
          <div className="skill-grid skill-grid-redesign">
            <article className="skill-box skill-card skill-language">
              <div className="skill-card-top"><span className="skill-index">01 / LANGUAGE</span><span className="skill-symbol" aria-hidden="true">C#</span></div>
              <div className="skill-card-content">
                <h3>C#</h3>
                <p>게임 로직과 시스템 구현</p>
              </div>
              <div className="skill-card-bottom"><span className="skill-chip">Programming</span><span aria-hidden="true" className="skill-card-arrow">↗</span></div>
            </article>
            <article className="skill-box skill-card skill-engine">
              <div className="skill-card-top"><span className="skill-index">02 / ENGINE</span><span className="skill-symbol skill-symbol-unity" aria-hidden="true">◈</span></div>
              <div className="skill-card-content">
                <h3>Unity</h3>
                <p>2D · 3D 게임 클라이언트 제작</p>
              </div>
              <div className="skill-card-bottom"><span className="skill-chip">Game Engine</span><span aria-hidden="true" className="skill-card-arrow">↗</span></div>
            </article>
            <article className="skill-box skill-card skill-version">
              <div className="skill-card-top"><span className="skill-index">03 / VERSION CONTROL</span><span className="skill-symbol skill-symbol-branch" aria-hidden="true">⑂</span></div>
              <div className="skill-card-content">
                <h3>Git <span className="skill-plus">/</span> GitHub</h3>
                <p>버전 관리와 코드 협업</p>
              </div>
              <div className="skill-card-bottom"><span className="skill-chip">Version Control</span><span aria-hidden="true" className="skill-card-arrow">↗</span></div>
            </article>
            <article className="skill-box skill-card skill-team">
              <div className="skill-card-top"><span className="skill-index">04 / COLLABORATION</span><span className="skill-symbol skill-symbol-team" aria-hidden="true">◎</span></div>
              <div className="skill-card-content">
                <h3>Jira <span className="skill-plus">/</span> Notion</h3>
                <p>일정 관리와 프로젝트 문서화</p>
              </div>
              <div className="skill-card-bottom"><span className="skill-chip">Collaboration</span><span aria-hidden="true" className="skill-card-arrow">↗</span></div>
            </article>
          </div>
        </section>

        <section className="section wrap project-section" id="projects">
          <div className="section-title-row"><div><p className="eyebrow">03 / SELECTED WORK</p><h2>Projects<span className="accent">.</span></h2></div><p>직접 참여한 프로젝트와 주요 구현 내용을 소개합니다.</p></div>
          <div className="project-grid">{projects.map(project => <ProjectCard key={project.title} project={project} onOpen={setSelected} />)}</div>
        </section>

        <section className="section soft-bg" id="experience">
          <div className="wrap">
            <div className="section-title-row"><div><p className="eyebrow">04 / BACKGROUND</p><h2>Experience & Education</h2></div></div>
            <div className="timeline">
              <div><span>2026.06 — 2026.12</span><strong>AI를 활용한 메타버스 Unity 게임 부트캠프 5기</strong><p>교육 과정 · 2026.12.22 수료 예정</p></div>
              <div><span>2021.03 — 2026.03</span><strong>대한민국 육군</strong><p>중사 · 통신운용반장</p></div>
              <div><span>2019.01 — 2019.10</span><strong>블루엔이(주)</strong><p>사원 · 치국관리</p></div>
              <div><span>2016.03 — 2019.01</span><strong>서울인공지능고등학교</strong><p>구 송파공업고등학교</p></div>
            </div>
          </div>
        </section>

        <section className="section wrap" id="contact">
          <p className="eyebrow">05 / CONTACT</p>
          <h2 className="contact-heading">함께 더 나은<br />게임을 만들고 싶습니다<span className="accent">.</span></h2>
          <div className="contact-links"><a href="mailto:habinsong0311@gmail.com">Email ↗</a><a href="https://github.com/habinsong0311-web" target="_blank" rel="noreferrer">GitHub ↗</a></div>
        </section>
      </main>

      <footer className="footer wrap"><span>© 2026 HABIN SONG</span><a href="#home">BACK TO TOP ↑</a></footer>

      {selected && (
        <div className="dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setSelected(null); }}>
          <section className="dialog case-dialog" role="dialog" aria-modal="true" aria-labelledby="case-title">
            <button className="dialog-close" onClick={() => setSelected(null)} aria-label="닫기">✕</button>
            <p className="eyebrow">{selected.type}</p>
            <h2 id="case-title">{selected.title}</h2>
            <p className="case-overview">{projectDetails[selected.title].overview}</p>
            {selected.image && <div className="dialog-image"><img src={selected.image} alt={`${selected.title} 프로젝트 이미지`} /><small>{selected.imageNote}</small></div>}
            <div className="case-facts">
              <div><span>개발 기간</span><strong>{projectDetails[selected.title].period}</strong></div>
              <div><span>개발 인원</span><strong>{projectDetails[selected.title].people}</strong></div>
              <div><span>담당 역할</span><strong>{projectDetails[selected.title].role}</strong></div>
            </div>
            <h3>주요 구현 기능</h3>
            <div className="case-features">
              {projectDetails[selected.title].features.map((item,index) => (
                <div key={item.title} className="case-feature">
                  <span className="case-feature-index">0{index+1}</span>
                  <div><h4>{item.title}</h4><p>{item.text}</p></div>
                </div>
              ))}
            </div>
            <h3>문제 해결 경험</h3>
            <div className="case-troubleshooting">
              <div><span>PROBLEM</span><p>{projectDetails[selected.title].problem}</p></div>
              <div><span>SOLUTION</span><p>{projectDetails[selected.title].solution}</p></div>
              <div><span>RESULT</span><p>{projectDetails[selected.title].result}</p></div>
            </div>
            <div className="tags">{selected.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            <div className="case-links">
              <a href={selected.github} target="_blank" rel="noreferrer" className="primary-link">GitHub 저장소 ↗</a>
              {projectDetails[selected.title].links.map(item => <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="secondary-link">{item.label} ↗</a>)}
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default App;
