import React, { useEffect, useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { letterSections } from './letterData.js';
import './styles.css';
import './doc.css';
import './letter.css';

function Letter() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch { /* storage may be disabled */ }
    return 'dark';
  });
  const header = useRef(null);
  const [active, setActive] = useState(letterSections[0].id);
  useEffect(() => {
    const sync = () => {
      const line = (header.current?.offsetHeight || 70) + 65;
      const current = letterSections.filter(s => document.getElementById(s.id)?.getBoundingClientRect().top <= line);
      setActive(current.at(-1)?.id || letterSections[0].id);
    };
    const measure = () => {
      document.documentElement.style.setProperty('--letter-header-height', `${header.current?.offsetHeight || 70}px`);
      sync();
    };
    const resize = new ResizeObserver(measure);
    if (header.current) resize.observe(header.current);
    measure();
    window.addEventListener('scroll', sync, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', sync);
      document.documentElement.style.removeProperty('--letter-header-height');
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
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
        <div className="doc-header-actions">
          {letterSections.map(s => <a key={s.id} href={`#${s.id}`} className={`doc-resource-link${active === s.id ? ' doc-resource-primary' : ''}`} aria-current={active === s.id ? 'location' : undefined}>{s.title}</a>)}

        </div>
      </header>
      <main className="letter-page">
        <section className="letter-hero wrap">
          <span className="letter-overline">ABOUT ME / PERSONAL STATEMENT</span>
          <h1>자기소개서</h1>
          <p>문제의 원인을 분석하고 개선하는 Unity 클라이언트 개발자 송하빈입니다.</p>
        </section>
        <div className="letter-body wrap">
          <aside className="letter-sidebar" aria-label="문서 목차">
            <p>CONTENTS</p>
            {letterSections.map((s, i) => <a href={`#${s.id}`} key={s.id}><span>0{i+1}</span>{s.title}</a>)}
            <a className="letter-back" href="./#about">← 포트폴리오 돌아가기</a>
          </aside>
          <div className="letter-articles">
            {letterSections.map((section, i) => (
              <article id={section.id} className="letter-article" key={section.id}>
                <span className="letter-number">0{i+1} / ABOUT ME</span>
                <h2>{section.title}</h2>
                <div className="letter-paragraphs">{section.paragraphs.map((p, j) => <p key={j}>{p}</p>)}</div>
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
