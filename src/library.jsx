import React, {useEffect, useRef, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowLeft, ArrowRight, X, Search, Sun, Moon, Sparkles, Feather, Mountain, Compass, Flower2} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource/caveat/latin-600.css'
import './style.css'
import './library.css'
import Header from './Header'
import books from './books.json'
import {Bookmark, BookOpen, Camera, CheckCircle2, CircleDashed} from 'lucide-react'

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

const goalBooks=books.filter(b=>b.goal2027).sort((a,b)=>a.goal2027-b.goal2027)
const target=10
const finished=goalBooks.filter(b=>status(b)==='Read').length

function Badge({book}){
 const state=status(book)
 const Icon={Read:CheckCircle2,Reading:BookOpen,TBR:CircleDashed}[state]
 return <span className={'badge '+state}><Icon size={15}/>
   {{Read:'Read',Reading:'Currently reading',TBR:'To read'}[state]}
 </span>
}

function Cover({book}){
 const [failed,setFailed]=useState(false)
 return failed||!book.cover ? <div className="binding">{title(book)}</div> :
   <img src={book.cover} alt="" onError={()=>setFailed(true)}/>
}

function Goal(){
 const panel=useRef()
 const [index,setIndex]=useState(null)
 return <>
 <button className="goalLink" aria-haspopup="dialog" onClick={()=>panel.current.showModal()}>
   <Bookmark size={24}/><span>My 2027 reading goal
   <small>{finished} of {target} read <progress value={finished} max={target}/></small></span>
   <ArrowRight size={18}/>
 </button>
 <dialog ref={panel} className="goalPanel" aria-labelledby="goalTitle"
   onClick={e=>{if(e.target===panel.current)panel.current.close()}}>
   <div className="paper">
     <button className="close" aria-label="Close goal" onClick={()=>panel.current.close()}><X/></button>
     <h2 id="goalTitle">My 2027 reading goal</h2>
     <div className="tally">{finished} of {target} read · {goalBooks.length} picked</div>
     <div className="picks">
       {goalBooks.map((book,i)=><button key={book.title} onClick={()=>setIndex(i)}>
         <Cover book={book}/><strong>{title(book)}</strong><Badge book={book}/>
       </button>)}
       {Array.from({length:Math.max(0,target-goalBooks.length)},(_,i)=>
         <div className="vacant" key={i}>{String(goalBooks.length+i+1).padStart(2,'0')}<small>Open spot</small></div>)}
     </div>
   </div>
   {index!==null&&<Details key={index} book={goalBooks[index]} close={()=>setIndex(null)}
     move={d=>setIndex((index+d+goalBooks.length)%goalBooks.length)}/>}
 </dialog>
 </>
}

function Details({book,move,close}){
 const dialog=useRef()
 const [photoFailed,setPhotoFailed]=useState(false)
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
 <Cover book={book}/>
 <div><Badge book={book}/>{book.shelf!=='On my TBR'&&<small> · {book.shelf}</small>}
 <h2 id="title">{title(book)}</h2>{book.author}
 <div className="score">
   {book.rating == null ? <span role="img" aria-label="Unrated">☆☆☆☆☆</span> :
     <><span aria-hidden="true">{"★".repeat(Math.floor(book.rating))}{"☆".repeat(5-Math.floor(book.rating))}</span> {book.rating} / 5</>}
 </div>
 <h3>My thoughts</h3><p>{!book.thoughts||book.thoughts==='TBR'?'No notes yet.':book.thoughts}</p></div></div>
 {book.goal2027&&<div className="memory">
   {book.photo&&!photoFailed?<img src={book.photo} alt={'Utkarsh reading '+title(book)} onError={()=>setPhotoFailed(true)}/>:
    <div><Camera size={28}/></div>}
   {book.photo&&!photoFailed?'Reading in 2027':'Photo to come'}
 </div>}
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
 <Goal/></div>
 <div className="tools"><div>{['All books',...shelves].map(f=>
 <button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}{f==='All books'?' · '+books.length:''}</button>)}</div>
 <label><Search size={18}/><input type="search" aria-label="Search books" placeholder="Title, author or shelf" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <aside className="hint">Pick a spine to see my notes
 <svg viewBox="0 0 95 62" aria-hidden="true"><path d="M4 57C62 61 80 22 53 27S76 66 85 7L71 18M85 7L92 23"/></svg></aside>
 </div>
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
