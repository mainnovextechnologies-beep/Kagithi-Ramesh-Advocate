import {useState, useRef} from "react";
import {ArrowLeft, ArrowRight, X} from "lucide-react";
import SectionHeading from "./SectionHeading";

const photos = [
  ["portrait","Kagithi Ramesh in chambers"], ["1","Outside the courthouse"],
  ["4","Reviewing case files"], ["3","Reading in chambers"],
  ["2","At the office desk"], ["5","Law library"],
  ["7","Office seating"], ["6","Office nameplate"]
];

export default function Gallery(){
  const viewer = useRef(null);
  const [index,setIndex] = useState(0);
  const move = step => setIndex(i => (i + step + photos.length) % photos.length);
  const [file,title] = photos[index];
  return <section className="section" id="gallery">
    <div className="container">
      <SectionHeading centered eyebrow="Photo gallery" title="Inside the practice"/>
      <div className="photos">
        {photos.map(([id,label],i)=><button key={id} aria-label={'View '+label}
          onClick={()=>{setIndex(i);viewer.current.showModal()}}>
          <img loading="lazy" src={'/images/'+id+'.webp'} alt={label}/>
        </button>)}
      </div>
    </div>
    <dialog className="viewer" ref={viewer} aria-label="Office photo viewer"
      onClick={e=>{if(e.target===viewer.current) viewer.current.close()}}
      onKeyDown={e=>{
        if(e.key==='ArrowLeft') move(-1);
        if(e.key==='ArrowRight') move(1);
      }}>
      <div>
        <header>Gallery · {index+1} / {photos.length}
          <button aria-label="Close gallery" onClick={()=>viewer.current.close()}><X/></button>
        </header>
        <img src={'/images/'+file+'.webp'} alt={title}/>
        <footer>
          <button aria-label="Previous photo" onClick={()=>move(-1)}><ArrowLeft/></button>
          <span aria-live="polite">{title}</span>
          <button aria-label="Next photo" onClick={()=>move(1)}><ArrowRight/></button>
        </footer>
      </div>
    </dialog>
  </section>
}
