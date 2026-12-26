import React, {useState} from 'react'
import {ArrowUpRight as Out, BookOpen, Menu, X} from 'lucide-react'
export default function Header({home=''}){
 const [open,setOpen]=useState(false)
 return <header onKeyDown={e=>e.key==='Escape' && setOpen(false)}>
 <a className="brand" href={home+'#top'} onClick={()=>setOpen(false)}>
 <svg width="40" height="40" viewBox="-22 -22 44 44" aria-hidden="true">
 {Array.from({length:12},(_,i)=><ellipse key={i} cy="-9" rx="4.7" ry="12" transform={'rotate('+i*30+')'} fill="var(--blue)"/>)}
 <path d="M-5 -4v3 M4 -5v3 M-7 4Q0 12 8 2" stroke="white" fill="none" strokeWidth="2.4" strokeLinecap="round"/></svg>Utkarsh Singh</a>
 <nav className={open?'open':''} onClick={()=>setOpen(false)}>
 {['Work','Research','Experience','About'].map(label=><a key={label} href={home+'#'+label.toLowerCase()}>{label}</a>)}
 <a className="bookshelf-link" href="/bookshelf/" aria-current={home ? 'page' : undefined}>
 <BookOpen size={17} aria-hidden="true"/>Bookshelf
 </a>
 </nav>
 <a className="resume" href="https://bit.ly/usingh">Resume <Out size={17}/></a>
 <button aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </header>
}

