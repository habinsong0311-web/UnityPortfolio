import React, { useEffect, useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { letterSections } from './letterData.js';
import './styles.css';
import './doc.css';
import './letter.css';

// Evidence links are tied to specific existing paragraphs, without changing the letter text.
const evidenceByParagraph = {
  '자기소개': {
    2: [
      { label: 'Card Game — AI 공격 후보 캐싱', href: './doc.html?p=card-game#feature-4' },
    ],
  },
  '지원동기': {
    1: [
      { label: 'Card Game — 적 AI 및 전투 시스템', href: './doc.html?p=card-game#feature-3' },
      { label: 'Dragon Slayer — 보스 AI·스킬 선택', href: './doc.html?p=dragon-slayer#feature-1' },
      { label: 'Dragon Slayer — 공격 예고·피격 판정', href: './doc.html?p=dragon-slayer#feature-2' },
    ],
  },
  '강점과-약점': {
    2: [
      { label: 'Dragon Slayer — 제단 기믹 및 네트워크 동기화', href: './doc.html?p=dragon-slayer#feature-3' },
    ],
  },
};

function LetterEvidence({ links }) {
  if (!links?.length) return null;
  return (
    <div aria-label="관련 구현 근거" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0 18px', margin: '0 0 24px' }}>
      {links.map(link => (
        <a className="skill-project-link" key={link.href} href={link.href} style={{ fontSize: '13px', fontWeight: 700, maxWidth: '100%', wordBreak: 'keep-all', overflowWrap: 'anywhere' }}>
          <span>{link.label} ↗</span>
        </a>
      ))}
    </div>
  );
}

function Letter() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch { /* storage may be disabled */ }
    return 'dark';
  });
  const header = useRef(null);
  useEffect(() => {
    const measure = () => {
      document.documentElement.style.setProperty('--letter-header-height', `${header.current?.offsetHeight || 70}px`);
    };
    const resize = new ResizeObserver(measure);
    if (header.current) resize.observe(header.current);
    measure();
    return () => {
      resize.disconnect();
      document.documentElement.style.removeProperty('--letter-header-height');
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#11151b':'#ffffff');
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* optional */ }
  }, [theme]);
  return (
    <>
      <header ref={header} className="site-header doc-header letter-header site-header-visible">
        <div className="doc-breadcrumb">
          <a href="./#about">← 포트폴리오</a>
          <span className="doc-breadcrumb-separator" aria-hidden="true">›</span>
          <strong>자기소개서</strong>
        </div>
        <div className="letter-header-tools">
          <button type="button" className="theme-toggle" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}>{theme === 'dark' ? '라이트 모드' : '다크 모드'}</button>
          <a className="doc-resource-link letter-pdf-download" href={`${import.meta.env.BASE_URL}downloads/Song_Habin_Self_Introduction.pdf`} download="송하빈_자기소개서.pdf">PDF로 저장</a>
        </div>
      </header>
      <main className="letter-page">
        <section className="letter-hero wrap">
          <span className="letter-overline">개발자 소개</span>
          <h1>자기소개서</h1>
          <p>문제의 원인을 분석하고 개선하는 Unity 클라이언트 개발자 송하빈입니다.</p>
        </section>
        <div className="letter-body wrap">
          <aside className="letter-sidebar" aria-label="문서 목차">
            <p>목차</p>
            {letterSections.map((s, i) => <a href={`#${s.id}`} key={s.id}><span>0{i+1}</span>{s.title}</a>)}
            <a className="letter-back" href="./#about">← 포트폴리오 돌아가기</a>
          </aside>
          <div className="letter-articles">
            {letterSections.map((section, i) => (
              <article id={section.id} className="letter-article" key={section.id}>
                <span className="letter-number">0{i+1} / 자기소개서</span>
                <h2>{section.title}</h2>
                <div className="letter-paragraphs">
                  {section.paragraphs.map((p, j) => {
                    const links = evidenceByParagraph[section.id]?.[j];
                    return (
                      <React.Fragment key={j}>
                        <p style={links?.length ? { marginBottom: '4px' } : undefined}>{p}</p>
                        <LetterEvidence links={links} />
                      </React.Fragment>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="letter-end wrap">
          <a href="./#about">← 포트폴리오로 돌아가기</a>
          <a href="#자기소개">맨 위로 ↑</a>
        </div>
      </main>
      <footer className="footer wrap"><span>© 2026 HABIN SONG</span><span>UNITY CLIENT DEVELOPER</span></footer>
    </>
  );
}
createRoot(document.getElementById('root')).render(<React.StrictMode><Letter /></React.StrictMode>);
