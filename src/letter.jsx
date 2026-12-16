import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { letterSections } from './letterData.js';
import './styles.css';
import './letter.css';

function Letter() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch { /* storage may be disabled */ }
    return 'dark';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* optional */ }
  }, [theme]);
  return (
    <>
      <header className="site-header letter-header">
        <a href="./#about" className="brand">HABIN<span className="brand-dot">.</span>SONG</a>
        <nav aria-label="자기소개서 메뉴">
          <a href="./#about">포트폴리오</a>
          <a href="#자기소개">자기소개</a>
          <a href="#지원동기">지원동기</a>
          <a href="#강점과-약점">강점과 약점</a>
          <a href="#앞으로의-포부">앞으로의 포부</a>
        </nav>
        <button type="button" className="theme-toggle" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}>
          <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          <span className="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </header>
      <main className="letter-page">
        <section className="letter-hero wrap">
          <span className="letter-overline">ABOUT ME / PERSONAL STATEMENT</span>
          <h1>자기소개서<span className="accent">.</span></h1>
          <p>문제의 원인을 분석하고 개선하는 Unity 클라이언트 개발자 송하빈입니다.</p>
          <div className="letter-quick-links">
            {letterSections.map(s => <a key={s.id} href={`#${s.id}`}>{s.title} ↗</a>)}
          </div>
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
