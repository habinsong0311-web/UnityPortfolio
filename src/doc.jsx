import React, {useEffect,useState,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {pomunculusDocument} from './pomunculusDocument.js';
import {dragonDocument} from './dragonDocument.js';
import {cardDocument} from './cardDocument.js';
import {projectDetails} from './projectDetails.js';
import './styles.css';
import './doc.css';
const potionToc=[['1-개요','1. 게임 소개 및 다운로드'],['2-프로젝트-개요','2. 프로젝트 개요'],['3-구현-내용','3. 구현 내용'],['feature-1','원소 기반 포션 제작 및 조합 기록'],['feature-2','상태 이상 기반 채집·드롭'],['feature-3','인벤토리와 포션 단축 슬롯'],['4-트러블-슈팅','4. 트러블 슈팅 경험'],['ai-usage','5. AI 활용 및 한계']];
const dragonToc=[['1-개요','1. 게임 소개 및 플레이 영상'],['2-프로젝트-개요','2. 프로젝트 개요'],['3-구현-내용','3. 구현 내용'],['feature-1','드래곤 보스 AI·스킬 선택'],['feature-2','보스 공격 예고 및 피격 판정'],['feature-3','제단 파괴 협동 기믹']];
const cardToc=[['1-개요','1. 게임 소개 및 다운로드'],['2-프로젝트-개요','2. 프로젝트 개요'],['3-구현-내용','3. 구현 내용'],['feature-1','덱 편집'],['feature-2','ScriptableObject 기반 카드 데이터 관리'],['feature-3','그리디 점수 기반 적 AI 및 전투 시스템'],['4-트러블-슈팅','4. 트러블 슈팅 경험'],['issue-1','카드·공격 유닛 선택 충돌'],['issue-2','공격 애니메이션 복귀 문제'],['5-구조-및-성능-개선','5. 구조 및 성능 개선'],['feature-4','AI 공격 후보 캐싱'],['ai-usage','6. AI 활용 및 한계']];
const project=new URLSearchParams(location.search).get('p');
const dragon=project==='dragon-slayer';
const card=project==='card-game';
const toc=card?cardToc:dragon?dragonToc:potionToc;
const info=card?{title:'Card Game',anchor:'p-card-game',video:'https://youtu.be/g-NATDEZr48',github:'https://github.com/habinsong0311-web/CardGame',notion:'https://app.notion.com/p/3d46c367da958037b338f84ad95a4129',download:'https://drive.google.com/drive/folders/1YolCB92gx3R5p1wWZm0oGRJJWkdEA9Ya?hl=ko',html:cardDocument}:dragon?{title:'Dragon Slayer',anchor:'p-dragon-slayer',video:'https://youtu.be/3C7RIjY-0ko',github:'https://github.com/habinsong0311-web/BossRaid',notion:'https://app.notion.com/p/4326c367da9580db891bd79348175527',html:dragonDocument}:{title:'Pomunculus',anchor:'p-pomunculus',video:'https://www.youtube.com/watch?v=rT9nOordQcU',github:'https://github.com/ShimJitae/Pomunculus',notion:'https://app.notion.com/p/4296c367da9580ba80e9e0fc480d6cf9',download:'https://devel-rocket.itch.io/pomunculus',html:pomunculusDocument};
const projectMeta=projectDetails[card?'Card Game':dragon?'Dragon Slayer':'Pomunculus'];
const facts=[
 ['장르',card?'2D 턴제 전략 카드 게임':dragon?'3D 백뷰 협동 보스 레이드':'3D 미드코어 액션 생존'],
 ['기간',projectMeta.period],
 ['인원',projectMeta.people],
 ['환경','Unity 6000.3.6f1, C#'],
 ['내 역할',projectMeta.role],
];
function ProjectSummary(){
 return <aside className="doc-project-summary" aria-label="프로젝트 요약 및 관련 링크">
   <section className="doc-summary-card" aria-labelledby="doc-summary-title">
     <h2 id="doc-summary-title">이 프로젝트</h2>
     <dl className="doc-summary-facts">{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
     <div className="doc-summary-actions">
       <a className="doc-resource-link doc-resource-primary" href={info.video} target="_blank" rel="noreferrer">시연 영상 ↗</a>
       <a className="doc-resource-link" href={info.github} target="_blank" rel="noreferrer">GitHub ↗</a>
       {info.download && <a className="doc-resource-link" href={info.download} target="_blank" rel="noreferrer">게임 다운로드 ↗</a>}
     </div>
   </section>
   <section className="doc-summary-card doc-summary-links" aria-label="원문 및 이동">
     <a href={info.notion} target="_blank" rel="noreferrer">Notion 페이지 ↗</a>
     <a href="#doc-top">맨 위로 ↑</a>
   </section>
 </aside>;
}
document.title=info.title+' | 기술 문서';
function Doc(){
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('portfolio-theme')==='light'?'light':'dark'}catch{return 'dark'}});
 const [active,setActive]=useState('1-개요');
 const body=useRef(null);
 const header=useRef(null);
 useEffect(()=>{document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#11151b':'#ffffff');try{localStorage.setItem('portfolio-theme',theme)}catch{}},[theme]);
 useEffect(()=>{
   const sync=()=>{const readingLine=(header.current?.offsetHeight||70)+55;const current=toc.filter(([id])=>{const el=document.getElementById(id);return el&&el.getBoundingClientRect().top<=readingLine});setActive(current.at(-1)?.[0]||toc[0][0]);};
   const measure=()=>{document.documentElement.style.setProperty('--doc-header-height',`${header.current?.offsetHeight||70}px`);sync();};
   const jump=()=>{try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()}catch{}};
   measure();jump();sync();window.addEventListener('scroll',sync,{passive:true});window.addEventListener('hashchange',jump);
   const resize=new ResizeObserver(measure);if(header.current)resize.observe(header.current);
   return()=>{window.removeEventListener('scroll',sync);window.removeEventListener('hashchange',jump);resize.disconnect();document.documentElement.style.removeProperty('--doc-header-height')};
 },[]);
 return <>
 <header ref={header} className="site-header doc-header site-header-visible">
   <div className="doc-breadcrumb">
     <a href={"./#"+info.anchor}>← 포트폴리오</a>
     <span className="doc-breadcrumb-separator" aria-hidden="true">›</span>
     <strong>{info.title} — 프로젝트 상세 문서</strong>
   </div>
   <div className="doc-header-actions">
     <a className="doc-resource-link doc-resource-primary" href={info.video} target="_blank" rel="noreferrer">시연 영상 ↗</a>
     <a className="doc-resource-link" href={info.notion} target="_blank" rel="noreferrer">Notion 원문 ↗</a>
     {info.download && <a className="doc-resource-link" href={info.download} target="_blank" rel="noreferrer">게임 다운로드 ↗</a>}
     <a className="doc-resource-link" href={info.github} target="_blank" rel="noreferrer">GitHub ↗</a>
     <button className="theme-toggle" onClick={()=>setTheme(t=>t==='dark'?'light':'dark')} type="button" aria-label={theme==='dark'?'라이트 모드로 전환':'다크 모드로 전환'}>{theme==='dark'?'☀ 라이트 모드':'☾ 다크 모드'}</button>
   </div>
 </header>
 <main id="doc-top" className="doc-wrap doc-wrap-with-summary"><div className="doc-title"><p className="eyebrow">프로젝트 기술 문서</p><h1>{info.title}</h1><p>기술 문서 · Unity 클라이언트 개발</p></div>
 <div className="doc-layout"><aside className="doc-sidebar"><p>목차</p><nav aria-label="기술 문서 목차">{toc.map(([id,label])=><a key={id} href={'#'+id} className={((id.startsWith('feature')||id.startsWith('issue'))?'sub ':'')+(active===id?'active':'')} aria-current={active===id?'location':undefined}>{label}</a>)}</nav></aside><article ref={body} className="doc-article" dangerouslySetInnerHTML={{__html:info.html}}/><ProjectSummary/></div><footer className="doc-footer"><a href={"./#"+info.anchor}>← 프로젝트로 돌아가기</a><a href="#1-개요">맨 위로 ↑</a></footer></main></>;
}
createRoot(document.getElementById('root')).render(<Doc/>);
