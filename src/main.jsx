import React from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUpRight as Out, ArrowDown, Github, Linkedin, Mail, ArrowUp, Asterisk} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource/caveat/latin-600.css'
import './style.css'
import Header from './Header'
import portrait from './utkarsh.jpg'

const github='https://github.com/utkarshsingh26'
const email='singh.utkarsh26@gmail.com'
const papers=[
 ['HICSS 2026','PatientLens with Mayo Clinic oncologists','https://scholarspace.manoa.hawaii.edu/items/11013107-0678-459c-b75b-7a96beb4cc23'],
 ['IEEE PacificVis 2025','The Story of Wagyu: Bringing Charm of Japan’s Pride to the World','https://y0uk1.github.io/PacificVis2025/'],
 ['ICAIS 2021','A Comprehensive Survey on Movie Recommendation Systems','https://ieeexplore.ieee.org/abstract/document/9395759']
]
const jobs=[
 ['Oct 2025 – Present','Lifespan Digital Health','https://lifespandh1.com','Founding Engineer'],
 ['May – Sep 2025','Arizona State University','https://www.asu.edu/','Agentic AI Researcher'],
 ['May – Jul 2024','Resilience, Inc','https://www.mylearningtools.org/','Backend Engineer Intern'],
 ['Jun 2021 – Feb 2023','Jio Platforms','https://www.jio.com/platforms/','Software Engineer'],
 ['Jan – May 2021','Cognizant','https://www.cognizant.com/us/en','Software Engineer Intern']
]

function Snapshot(){
 return <div className="snapshot">
 <figure><img src={portrait} alt="Utkarsh Singh smiling on a tree-lined street"/><figcaption>hey, that’s me! <span>☺</span></figcaption></figure>
 <svg className="scribbles" viewBox="0 0 440 430" aria-hidden="true">
 <path d="M48 112Q49 84 25 81Q51 80 53 51Q52 78 76 82Q50 84 48 112ZM13 128Q28 128 30 110Q29 127 44 130Q28 129 27 146Q28 129 13 128Z"/>
 <path d="M377 111l22 -26m-12 44 36 -10m-37 29 23 5" strokeWidth="5"/>
 <path d="M427 260C440 317 394 349 383 325S425 291 403 346Q389 377 340 381m19 -17 -21 17 24 12"/>
 </svg></div>
}

function Hero(){
 return <section className="hero">
 <div><div className="status"><i/>Founding Engineer at Lifespan Digital Health</div>
 <h1>Hi, I’m <br/><em>Utkarsh Singh<svg viewBox="0 0 500 26" preserveAspectRatio="none" aria-hidden="true"><path d="M2 20Q195 -9 496 12Q309 5 147 23" /></svg></em>.</h1>
 <p>I build AI tools and data systems for healthcare. Lately, I’ve been helping doctors spend less time digging through patient charts.</p>
 <div className="actions"><a className="cta" href="#work">View my work <ArrowDown size={18}/></a>
 <a href={github} aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/in/singhutkarsh98/" aria-label="LinkedIn"><Linkedin/></a><a href={'mailto:'+email} aria-label="Email"><Mail/></a></div>
 </div><Snapshot/></section>
}

function Illustration({trial}){
 return <svg viewBox="0 0 260 210" className="art" aria-hidden="true" stroke="#19253c" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="white">
 {trial?<g transform="rotate(25 130 110)">
 <path d="M78 15C78 100 186 85 186 165S78 218 78 282" strokeWidth="18" fill="none"/>
 <path d="M78 15C78 100 186 85 186 165S78 218 78 282" stroke="#ae8df9" strokeWidth="12" fill="none"/>
 {[23,39,55,71,119,135,151,167,183,199].map(y=>{let x=Math.abs(Math.cos((y-18)*Math.PI/150))*50;return <path key={y} d={'M'+(132-x)+' '+y+'h'+2*x} strokeWidth="4"/>})}
 <path d="M186 15C186 100 78 85 78 165S186 218 186 282" strokeWidth="18" fill="none"/>
 <path d="M186 15C186 100 78 85 78 165S186 218 186 282" stroke="#faf5ff" strokeWidth="12" fill="none"/>
 </g>:<g transform="rotate(-12 120 110)">
 <rect x="51" y="36" width="124" height="166" rx="10" fill="#7bafff"/><rect x="61" y="27" width="124" height="166" rx="10"/>
 <path fill="#649bff" d="M86 48h13v10h10v13H99v10H86V71H76V58h10Z"/>
 <path d="M123 56h43m-43 14h28M80 102h82m-82 14h73m-73 15h55m-55 29h38"/>
 <path d="M183 151l34 44" strokeWidth="20"/><path d="M183 151l34 44" stroke="#3873ef" strokeWidth="14"/>
 <circle cx="158" cy="123" r="47" fill="#8bbaff"/><circle cx="158" cy="123" r="39" fill="#effaff"/>
 <path d="M124 125h17l7 -18 11 36 11 -26 5 8h16" stroke="#245ce3" fill="none"/>
 </g>}
 <path d="M214 31q0 16 14 17-14 1-14 17-1-16-14-17 13-1 14-17ZM32 107v20m-10-10h20"/>
 </svg>
}

function Work(){
 return <section id="work"><div className="heading"><h2><Asterisk/>Selected work</h2><a href={github}>All on GitHub <Out/></a></div>
 <div className="grid">
 {['PatientLens','Clinical Trials Agent'].map((name,i)=><a key={name} className="project" href={github+(i?'/Clinical_Trials_Agent':'/patient-portraits-thesis')}>
 <div className="cover"><Illustration trial={i}/><Out/></div>
 <h3>{name}</h3><p>{i?'Ask a question in plain English and watch the agent turn live clinical trial data into charts.':'I worked with Mayo Clinic oncologists to surface relevant chart history and cut visit prep time by 45%.'}</p></a>)}
 </div></section>
}

function Listing({title,items}){
 return <section id={title.toLowerCase()}><h2><Asterisk/>{title}</h2>
 {items.map(([date,name,url,role])=><a className="row" key={name} href={url}><small>{date}</small><strong>{name}</strong><span>{role}</span><Out/></a>)}</section>
}

function App(){
 return <div id="top"><Header/><main><Hero/><Work/>
 <Listing title="Research" items={papers}/><Listing title="Experience" items={jobs}/>
 <section id="about"><h2><Asterisk/>About me</h2>
 <p>I’m a founding engineer at Lifespan Digital Health. At ASU’s Sonoran Visualization Lab, I worked on a question I still think about today. What does a doctor need to know in the few minutes before a visit?</p>
 <p>On <a href="/bookshelf/">my bookshelf</a> you’ll find <a href="https://www.goodreads.com/book/show/17332218-words-of-radiance">Words of Radiance</a> next to <a href="https://www.goodreads.com/en/book/show/59316367-look-closer">Look Closer</a>. For movies, there’s <a href="https://letterboxd.com/singhutkarsh26/">Letterboxd</a>.</p>
 <p>You can also find me on <a href="https://scholar.google.com/citations?user=y40YvsgAAAAJ&hl=en">Google Scholar</a> and <a href="https://www.instagram.com/definitelynotutkarshsingh/">Instagram</a>. And yes, I made a slide deck about <a href="https://docs.google.com/presentation/d/1FrayH4CqZpq9X7_7qMjqABrB6nE-aYrbddJ_5o8Xcng/edit">why you should hire me</a>.</p>
 <div className="actions"><a className="cta" href={'mailto:'+email}>Say hello <Mail size={18}/></a><a href="https://calendly.com/singh-utkarsh26">Schedule a call <Out/></a></div></section></main>
 <footer>© {new Date().getFullYear()} Utkarsh Singh<a href="#top">Back to top <ArrowUp/></a></footer></div>
}
createRoot(document.getElementById('root')).render(<App/>)
