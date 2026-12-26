import React, {useEffect, useRef, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowLeft, ArrowRight, X, Search, Sun, Moon, Sparkles, Feather, Mountain, Compass, Flower2} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource/caveat/latin-600.css'
import './style.css'
import './library.css'
import Header from './Header'
import books from './books.json'

const colors=['#203957','#903e32','#306054','#553954','#cb8d36','#294f78','#693432','#283638','#405a9e','#29766c','#79343d','#68472f','#233e69','#944c34','#36364d','#2f6058']
const marks=[Moon,Sun,Mountain,Sparkles,Compass,Feather,Flower2]
const shelves=['Reading','TBR','Read']
const status=b=>b.status==='reading'?'Reading':b.shelf==='On my TBR'?'TBR':'Read'
const title=b=>b.title.replace('Ascencion','Ascension')

function Plant(){
 return <svg className="plant" viewBox="0 0 154 195" aria-hidden="true">
 <g stroke="#294b39" strokeWidth="2" fill="none">
 {[[15,70],[42,34],[79,12],[117,36],[144,69],[103,70],[60,60],[27,106],[134,111]].map(([x,y],i)=>
 <g key={x}><path d={`M77 151 Q77 ${y+32} ${x} ${y}`}/>
 <g transform={`translate(${x} ${y}) rotate(${(x-77)*1.04})`}>
 <path d="M0 48Q-25 25 0 0Q28 24 0 48" fill={i%2?'#548257':'#729e65'}/><path d="M0 47V13"/></g></g>)}
 </g>
 <g stroke="#643f2e" strokeWidth="2"><path d="M40 137H115L105 191Q78 196 50 191Z" fill="#ca6a46"/>
 <rect x="35" y="130" width="85" height="15" rx="4" fill="#e28b5d"/>
 <path d="M65 161v5m23-5v5m-19 6q8 10 16 0" fill="none" strokeLinecap="round" strokeWidth="3"/></g></svg>
}

function Spine({book,onClick}){
 const n=books.indexOf(book)
 const Mark=marks[n%marks.length]
 return <button className={'spine type'+n%4} data-long={title(book).length>=19} onClick={onClick}
 aria-label={title(book)+' by '+book.author} style={{'--cloth':colors[n%colors.length],
 '--height':Math.max(248+(n*37)%64, title(book).length*8+91)+'px','--width':62+(n*23)%14+'px'}}>
 <Mark size={21}/><b>{title(book)}</b><small>{book.author.split(' ').at(-1)}</small>
 </button>
}

function Details({book,move,close}){
 const dialog=useRef()
 const [broken,setBroken]=useState(false)
 useEffect(()=>{dialog.current.showModal()},[])
 return <dialog ref={dialog} aria-labelledby="title" onClose={close}
 onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
 onKeyDown={e=>{
   if(e.key==='ArrowRight')move(1)
   if(e.key==='ArrowLeft')move(-1)
 }}>
 <div className="paper">
 <button className="close" aria-label="Close book" onClick={()=>dialog.current.close()}><X/></button>
 <div className="details" aria-live="polite">
 {broken||!book.cover?<div className="binding">{title(book)}</div>:<img src={book.cover} alt="" onError={()=>setBroken(true)}/>}
 <div><small>{status(book)}{book.shelf!=='On my TBR' && ' · '+book.shelf}</small>
 <h2 id="title">{title(book)}</h2>{book.author}
 <div className="score">
   {book.rating == null ? <span role="img" aria-label="Unrated">☆☆☆☆☆</span> :
     <><span aria-hidden="true">{"★".repeat(Math.floor(book.rating))}{"☆".repeat(5-Math.floor(book.rating))}</span> {book.rating} / 5</>}
 </div>
 <h3>My thoughts</h3><p>{!book.thoughts||book.thoughts==='TBR'?'No notes yet.':book.thoughts}</p></div></div>
 <div className="controls"><button aria-label="Previous book" onClick={()=>move(-1)}><ArrowLeft/></button>

 <button aria-label="Next book" onClick={()=>move(1)}><ArrowRight/></button></div>
 </div></dialog>
}

function Library(){
 const [filter,setFilter]=useState('All books')
 const [query,setQuery]=useState('')
 const [index,setIndex]=useState(null)
 const groups=shelves.map(name=>({name,items:books.filter(b=>(filter==='All books'||status(b)===filter)&&
   [title(b),b.author,b.shelf,status(b)].join(' ').toLowerCase().includes(query.trim().toLowerCase()) && status(b)===name)})).filter(group=>group.items.length)
 const matches=groups.flatMap(group=>group.items)
 return <div id="top"><Header home="/"/>
 <main className="library">
 <div className="intro"><h1>My <em>bookshelf.</em></h1>
 <div className="hint">Pick a spine to see my notes
 <svg viewBox="0 0 95 62" aria-hidden="true"><path d="M4 5C62 1 80 40 53 35S76 -4 85 55L71 44M85 55L92 39"/></svg></div></div>
 <div className="tools"><div>{['All books',...shelves].map(f=>
 <button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}{f==='All books'?' · '+books.length:''}</button>)}</div>
 <label><Search size={18}/><input type="search" aria-label="Search books" placeholder="Title, author or shelf" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
 {!matches.length&&<p>No matching books. <button onClick={()=>{setFilter('All books');setQuery('')}}>Show all books</button></p>}
 {groups.map(({name,items})=>
 <div className="collection" key={name}>
 <h2 id={name}>{name} <small>{items.length}</small></h2>
 <div className="aisle" role="region" aria-labelledby={name} tabIndex={0}>
 <div className="shelf">
 {items.map(book=><Spine key={book.title} book={book} onClick={()=>setIndex(matches.indexOf(book))}/>)}
 {name==='Reading'&&<Plant/>}
 </div></div></div>)}
 {index!==null&&<Details key={index} book={matches[index]} close={()=>setIndex(null)} move={delta=>setIndex((index+delta+matches.length)%matches.length)}/>}
 </main></div>
}
createRoot(document.getElementById('root')).render(<Library/>)
