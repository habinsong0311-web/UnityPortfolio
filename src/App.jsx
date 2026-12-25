import { useEffect, useState } from 'react';
import { projectDetails } from './projectDetails.js';

const projects = [
  {
    number: '01',
    title: 'Pomunculus',
    type: 'TEAM PROJECT · 3D ACTION SURVIVAL',
    detail: '원소 기반 포션 제작과 상태 이상 기반 채집 시스템을 구현한 액션 생존 게임입니다.',
    skills: ['Unity', 'C#', 'ScriptableObject'],
    theme: 'potion',
    image: 'https://raw.githubusercontent.com/habinsong0311-web/Pomunculus/main/Assets/KMS/Sprites/Title/Title_Pomunculus_1920x1080.png',
    imageFit: 'contain',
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
    image: './images/dragon-slayer.png',
    fallbackImage: 'https://img.youtube.com/vi/3C7RIjY-0ko/hqdefault.jpg',
    imageNote: '직접 제공한 Dragon Slayer 플레이 화면',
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
    image: './images/card-game.png',
    fallbackImage: 'https://raw.githubusercontent.com/habinsong0311-web/CardGame/main/Assets/AiImage/Battle.png',
    imageNote: '직접 제공한 Card Game 시작 메뉴 화면',
    github: 'https://github.com/habinsong0311-web/CardGame',
    download: 'https://drive.google.com/drive/folders/1YolCB92gx3R5p1wWZm0oGRJJWkdEA9Ya?hl=ko',
    highlights: ['전장 상태 기반 적 AI', 'Dictionary 캐싱을 통한 불필요한 계산 감소', '덱 편집 및 카드 데이터 관리'],
  },
];

const nav = [
  ['소개', '#about'],
  ['기술 스택', '#skills'],
  ['프로젝트', '#projects'],
  ['경력', '#experience'],
];

function SkillProjectLink({ project, children, href }) {
  const targets = {
    'Pomunculus': '#p-pomunculus',
    'Dragon Slayer': '#p-dragon-slayer',
    'Card Game': '#p-card-game',
  };
  return (
    <p className="skill-project-row">
      <a className="skill-project-link" href={href || targets[project]} title={`${project} ${href ? "AI 활용 및 한계" : "프로젝트"}로 이동`} aria-label={`${children} — ${project} ${href ? "AI 활용 및 한계" : "프로젝트"}로 이동`}>
        <span>{children}</span>
      </a>
    </p>
  );
}

function ProjectCard({ project, onOpen }) {
  const info = projectDetails[project.title];
  if (project.theme === 'potion') {
    return (
      <article className="potion-editorial" id="p-pomunculus">
        <div className="potion-editorial-main">
          <div className="potion-editorial-copy">
            <h3>Pomunculus</h3>
            <p className="potion-editorial-intro">{info.overview}</p>
            <dl className="potion-editorial-facts">
              <div><dt>장르</dt><dd>3D 미드코어 액션 생존</dd></div>
              <div><dt>기간</dt><dd>{info.period}</dd></div>
              <div><dt>인원</dt><dd>{info.people}</dd></div>
              <div><dt>환경</dt><dd>Unity 6000.3.6f1, C#</dd></div>
              <div><dt>구현</dt><dd>{info.role}</dd></div>
            </dl>
            <div className="project-showcase-tags" aria-label="기술 스택">
              {['ScriptableObject', '원소 기반 제작', 'Dictionary', '조합 기록', '인벤토리 UI'].map(skill => <span key={skill}>{skill}</span>)}
            </div>
            <div className="potion-editorial-actions">
              <a className="potion-action-primary" href="https://www.youtube.com/watch?v=rT9nOordQcU" target="_blank" rel="noreferrer">시연 영상 <span>›</span></a>
              <a className="potion-action-primary" href="./doc.html?p=pomunculus#1-개요">상세 문서 <span>›</span></a>
              <a href="https://devel-rocket.itch.io/pomunculus" target="_blank" rel="noreferrer">게임 다운로드 <span>›</span></a>
              <a href="https://github.com/ShimJitae/Pomunculus" target="_blank" rel="noreferrer">GitHub <span>›</span></a>
            </div>
          </div>
          <button type="button" className="potion-editorial-cover" onClick={() => onOpen(project)} aria-label="Pomunculus 상세 보기">
            <img src={project.image} alt="Pomunculus 타이틀 이미지" loading="lazy" />
          </button>
        </div>
        <div className="potion-editorial-focus">
          <h4>개발 초점</h4>
          <p>재료별 조합을 직접 등록하는 대신 네 가지 원소 수치를 합산해 포션 제작 결과를 판정하도록 구현했습니다. 같은 재료를 다른 순서로 투입해도 조합이 중복 기록되지 않도록 재료 ID를 정렬하고, 성공한 조합을 다시 사용할 수 있는 구조를 설계했습니다.</p>
        </div>
      </article>
    );
  }
  const isDragon = project.theme === 'dragon';
  const genre = isDragon ? '3D 백뷰 협동 보스 레이드' : '2D 턴제 전략 카드 게임';
  const tags = isDragon
    ? ['Behavior Graph', 'Photon PUN', 'RPC', '공격 패턴', '피격 판정']
    : ['ScriptableObject', 'Dictionary', '점수 기반 AI', 'C# 이벤트', 'JSON 저장'];
  const focus = isDragon
    ? 'Behavior Graph를 활용해 대상 탐색과 스킬 선택, 공격 실행을 분리했습니다. 멀티플레이 환경에서는 방장이 제단 기믹의 성공·실패를 판정하고 RPC로 결과를 공유해 참가자 간의 일관성을 유지하도록 구현했습니다.'
    : '적 AI가 행동을 결정할 때마다 공격 후보를 다시 계산하는 구조를 개선했습니다. Dictionary에 공격자와 대상의 조합을 캐싱하고, 유닛 상태가 변경되었을 때 관련 후보만 갱신하도록 설계해 불필요한 반복 계산을 줄였습니다.';
  const video = info.links.find(link => link.label === '플레이 영상');
  return (
    <article className="potion-editorial" id={isDragon ? 'p-dragon-slayer' : 'p-card-game'}>
      <div className="potion-editorial-main">
        <div className="potion-editorial-copy">
          <h3>{project.title}</h3>
          <p className="potion-editorial-intro">{info.overview}</p>
          <dl className="potion-editorial-facts">
            <div><dt>장르</dt><dd>{genre}</dd></div>
            <div><dt>기간</dt><dd>{info.period}</dd></div>
            <div><dt>인원</dt><dd>{info.people}</dd></div>
            <div><dt>환경</dt><dd>Unity 6000.3.6f1, C#</dd></div>
            <div><dt>구현</dt><dd>{info.role}</dd></div>
          </dl>
          <div className="project-showcase-tags" aria-label="기술 스택">
            {tags.map(skill => <span key={skill}>{skill}</span>)}
          </div>
          <div className="potion-editorial-actions">
            {video && <a className="potion-action-primary" href={video.url} target="_blank" rel="noreferrer">시연 영상 <span>›</span></a>}
            <a className="potion-action-primary" href={isDragon ? "./doc.html?p=dragon-slayer#1-개요" : "./doc.html?p=card-game#1-개요"}>상세 문서 <span>›</span></a>
            {project.download && <a href={project.download} target="_blank" rel="noreferrer">게임 다운로드 <span>›</span></a>}
            <a href={project.github} target="_blank" rel="noreferrer">GitHub <span>›</span></a>
          </div>
        </div>
        <button type="button" className="potion-editorial-cover" onClick={() => onOpen(project)} aria-label={`${project.title} 상세 보기`}>
          <img src={project.image} alt={`${project.title} 대표 이미지`} loading="lazy" />
        </button>
      </div>
      <div className="potion-editorial-focus">
        <h4>개발 초점</h4>
        <p>{focus}</p>
      </div>
    </article>
  );
}


function App() {
  const [selected, setSelected] = useState(null);
  const [activeSection, setActiveSection] = useState(() => window.location.hash || '#home');
  const [headerVisible, setHeaderVisible] = useState(false);
  useEffect(() => {
    // A direct link from a separate project document should reach its project after React mounts.
    if (!window.location.hash) return undefined;
    const frame = window.requestAnimationFrame(() => {
      try { document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView(); } catch {}
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const about = document.getElementById('about');
    const hero = document.getElementById('home');
    if (!about || !hero) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = parseFloat(getComputedStyle(about).scrollMarginTop) || 0;
      setHeaderVisible(about.getBoundingClientRect().top <= offset + 2);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(hero);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'experience']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const header = document.querySelector('.site-header');
    const about = document.getElementById('about');
    if (!about || !sections.length) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      // Use the section crossing the reading line, not its visible percentage.
      const margin = parseFloat(getComputedStyle(about).scrollMarginTop) || 0;
      const readingLine = Math.max(header?.offsetHeight || 0, margin) + 8;
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) current = section;
        else break;
      }
      const last = sections[sections.length - 1];
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 &&
          last.getBoundingClientRect().top < window.innerHeight) current = last;
      setActiveSection('#' + current.id);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    const observer = new ResizeObserver(schedule);
    sections.forEach(section => observer.observe(section));
    if (header) observer.observe(header);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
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
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#11151b':'#ffffff');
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
      <main>
        <section className="hero hero-intro" id="home">
          <div className="hero-theme-actions">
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
          </div>
          <div className="wrap hero-intro-inner">
            <div className="hero-profile-row">
              <div className="hero-intro-content">
                <p className="hero-portfolio-label">PORTFOLIO</p>
                <div className="hero-name-line">
                  <h1>송하빈</h1>
                  <span>SONG HABIN</span>
                </div>
                <p className="hero-intro-role">문제의 원인을 분석하고 개선하는<br className="mobile-break" /> Unity 클라이언트 개발자</p>
              </div>
              <div className="hero-profile-details">
                <img className="hero-profile-photo" src="./images/profile-habin.webp" alt="송하빈 프로필 사진" width="1286" height="1714" />
                <dl className="hero-contact-details" aria-label="연락처">
                  <div><dt>이메일</dt><dd><a href="mailto:habinsong0311@gmail.com">habinsong0311@gmail.com</a></dd></div>
                  <div><dt>GitHub</dt><dd><a href="https://github.com/habinsong0311-web" target="_blank" rel="noreferrer">github.com/habinsong0311-web ↗</a></dd></div>
                  <div><dt>전화번호</dt><dd><a href="tel:01020557301">010-2055-7301</a></dd></div>
                  <div><dt>YouTube</dt><dd><a href="https://www.youtube.com/@%EC%86%A1%ED%95%98%EB%B9%88-e9h/videos" target="_blank" rel="noreferrer">youtube.com/@송하빈-e9h ↗</a></dd></div>
                </dl>
              </div>
            </div>
            <div className="hero-project-grid" aria-label="대표 프로젝트 바로가기">
              {projects.map(project => (
                <a className="hero-project-card" key={project.title} href={project.theme === 'potion' ? '#p-pomunculus' : project.theme === 'dragon' ? '#p-dragon-slayer' : '#p-card-game'}>
                  <div className="hero-project-image">
                    <img src={project.image} alt={`${project.title} 대표 이미지`} onError={project.fallbackImage ? event => { if (event.currentTarget.getAttribute('src') !== project.fallbackImage) event.currentTarget.src = project.fallbackImage; } : undefined} />
                  </div>
                  <div className="hero-project-caption"><strong>{project.title}</strong><span aria-hidden="true">↘</span></div>
                </a>
              ))}
            </div>
            <a className="hero-intro-scroll" href="#about" aria-label="소개 섹션으로 이동">자기소개 <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <header className={`site-header${headerVisible ? ' site-header-visible' : ''}`} aria-hidden={!headerVisible}>
          <a href="#home" className="brand">송하빈</a>
          <nav aria-label="주 메뉴">{nav.map(([label, href]) => <a href={href} key={href} className={activeSection === href ? "active" : undefined} aria-current={activeSection === href ? "location" : undefined}>{label}</a>)}</nav>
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
          </div>
        </header>

        <section className="section about-spotlight" id="about">
          <div className="wrap about-spotlight-inner">
            <p className="about-label">01 / 자기소개</p>
            <h2>자기소개</h2>
            <div className="about-summary">
              <p>Unity와 C#을 기반으로 개인 및 팀 프로젝트를 개발하며, 게임 시스템의 흐름과 구조를 고민해 왔습니다. 기능을 구현하는 것에 그치지 않고, 문제의 원인을 파악해 개선하는 과정을 중요하게 생각합니다.</p>
              <p>Card Game에서는 적 AI의 공격 후보를 캐싱해 반복 계산을 줄였고, Dragon Slayer에서는 보스 개발과 네트워크 구현을 함께 맡아 팀의 핵심 기능을 완성했습니다.</p>
            </div>
            <a className="about-letter-button" href="./letter.html#자기소개">자기소개서 <span aria-hidden="true">›</span></a>
          </div>
        </section>

        <section className="section wrap skills-simple-section" id="skills">
          <div className="skills-simple-header">
            <p className="eyebrow">02 / 기술 스택</p>
            <h2>기술 스택</h2>
          </div>

          <div className="skills-simple-grid">
            <article className="skills-simple-item">
              <span className="skills-simple-icon" aria-hidden="true">◈</span>
              <h3>Unity</h3>
              <SkillProjectLink project="Card Game">2D 턴제 카드 게임의 전투 시스템 구현</SkillProjectLink>
              <SkillProjectLink project="Dragon Slayer">Behavior Graph로 보스 AI 및 공격 패턴 구현</SkillProjectLink>
              <SkillProjectLink project="Pomunculus">인벤토리 UI 및 포션 단축 슬롯 구현</SkillProjectLink>
            </article>
            <article className="skills-simple-item">
              <span className="skills-simple-icon skills-code-icon" aria-hidden="true">&lt;/&gt;</span>
              <h3>C#</h3>
              <SkillProjectLink project="Card Game">전장 상황을 평가하는 점수 기반 적 AI 구현</SkillProjectLink>
              <SkillProjectLink project="Card Game">Dictionary 캐싱으로 공격 후보 반복 계산 감소</SkillProjectLink>
              <SkillProjectLink project="Card Game">이벤트를 활용한 상태 변경 감지 및 갱신</SkillProjectLink>
            </article>
            <article className="skills-simple-item">
              <span className="skills-simple-icon" aria-hidden="true">▤</span>
              <h3>데이터 처리</h3>
              <SkillProjectLink project="Card Game">ScriptableObject로 카드 데이터 관리</SkillProjectLink>
              <SkillProjectLink project="Pomunculus">ScriptableObject로 포션 데이터 관리</SkillProjectLink>
              <SkillProjectLink project="Card Game">JSON으로 덱 정보 저장 및 불러오기</SkillProjectLink>
              <SkillProjectLink project="Pomunculus">재료 ID 정렬로 포션 조합 중복 기록 방지</SkillProjectLink>
            </article>
          </div>

          <h3 className="skills-subheading">라이브러리 · 네트워크</h3>
          <div className="skills-simple-grid">
            <article className="skills-simple-item">
              <span className="skills-simple-icon" aria-hidden="true">⌁</span>
              <h3>Photon PUN</h3>
              <SkillProjectLink project="Dragon Slayer">협동 보스 레이드 멀티플레이 구현</SkillProjectLink>
              <SkillProjectLink project="Dragon Slayer">RPC와 네트워크 시간을 이용한 제단 기믹 동기화</SkillProjectLink>
            </article>
            <article className="skills-simple-item">
              <span className="skills-simple-icon" aria-hidden="true">◇</span>
              <h3>Firebase</h3>
              <p>프로젝트에서 데이터 관리 및 연동에 활용</p>
            </article>
            <article className="skills-simple-item">
              <span className="skills-simple-icon" aria-hidden="true">⌇</span>
              <h3>DOTween</h3>
              <SkillProjectLink project="Card Game">카드 공격 이동과 피격 애니메이션 구현</SkillProjectLink>
              <SkillProjectLink project="Card Game">동시 애니메이션 충돌 문제 수정</SkillProjectLink>
            </article>
          </div>

          <h3 className="skills-subheading">협업 · 개발 도구</h3>
          <div className="skills-simple-grid">
            <article className="skills-simple-item">
              <span className="skills-simple-icon" aria-hidden="true">⑂</span>
              <h3>Git · GitHub</h3>
              <p>프로젝트 소스 관리 및 팀 협업</p>
            </article>
            <article className="skills-simple-item">
              <span className="skills-simple-icon" aria-hidden="true">▣</span>
              <h3>Notion</h3>
              <p>기획 및 기술 문서 정리</p>
            </article>
            <article className="skills-simple-item">
              <span className="skills-simple-icon" aria-hidden="true">✧</span>
              <h3>ChatGPT</h3>
              <SkillProjectLink project="Pomunculus" href="./doc.html?p=pomunculus#ai-usage">포션 제작 및 조합 기록 구조 검토</SkillProjectLink>
              <SkillProjectLink project="Card Game" href="./doc.html?p=card-game#ai-usage">손패 데이터 관리 및 카드 미리보기 학습</SkillProjectLink>
              <p>AI 제안의 한계 검토 및 프로젝트 요구사항 반영</p>
            </article>
          </div>
        </section>

        <section className="section wrap project-section project-showcase-section" id="projects">
          <div className="project-showcase-section-title">
            <p className="eyebrow">03 / 프로젝트</p>
            <h2>프로젝트</h2>
            <p>개발한 게임과 직접 담당한 시스템을 소개합니다. 프로젝트를 선택하면 구현 과정과 문제 해결 경험을 볼 수 있습니다.</p>
          </div>
          <div className="project-showcase-list">{projects.map(project => <ProjectCard key={project.title} project={project} onOpen={setSelected} />)}</div>
        </section>

        <section className="section soft-bg" id="experience">
          <div className="wrap">
            <div className="section-title-row"><div><p className="eyebrow">04 / 경력 및 교육</p><h2>경력 및 교육</h2></div></div>
            <div className="timeline">
              <div><span>2026.06 — 2026.12</span><strong>AI를 활용한 메타버스 Unity 게임 부트캠프 5기</strong><p>교육 과정 · 2026.12.22 수료</p></div>
              <div><span>2021.03 — 2026.03</span><strong>대한민국 육군</strong><p>중사 · 통신운용반장</p></div>
              <div><span>2019.01 — 2019.10</span><strong>블루엔이(주)</strong><p>사원 · 치국관리</p></div>
              <div><span>2016.03 — 2019.01</span><strong>서울인공지능고등학교</strong><p>구 송파공업고등학교</p></div>
            </div>
          </div>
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
              {selected.theme === "card" && <a href="./doc.html?p=card-game#1-개요" className="secondary-link">상세 문서 ↗</a>}
              {selected.download && <a href={selected.download} target="_blank" rel="noreferrer" className="secondary-link">게임 다운로드 ↗</a>}
              {projectDetails[selected.title].links.map(item => <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="secondary-link">{item.label} ↗</a>)}
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default App;
