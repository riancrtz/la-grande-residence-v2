import {useState} from 'react';
import {peso,rooms} from '../data.js';
import Photo from './Photo.jsx';

export default function Rooms(){
 const featuredRooms=rooms.filter(room=>['p2-deluxe-studio-a','p2-master-suite','p2-grand-studio-b'].includes(room.id));
 const [i,setI]=useState(0),r=featuredRooms[i];
 return <section id="rooms" className="roomsSection dark reveal">
  <div className="suiteHeading"><div><p className="eyebrow">OUR ROOMS</p><h2>Choose Your<br/>Perfect Stay</h2></div><p>Elegantly designed rooms tailored to your comfort and style.</p></div>
  <div className="suite">
   <div className="info">
    <p className="roomIndex">{r.category} <span>·</span> Phase {r.phase}</p>
    <h3>{r.name}</h3>
    <ul className="roomFacts"><li>{r.pax} Pax</li><li>{r.children} Child</li></ul>
    <div className="roomRates"><p><span>Daily</span><strong>{peso(r.daily)}</strong></p><p><span>Monthly</span><strong>{peso(r.monthly)}</strong></p></div>
    <p className="rateNote">Rates shown on the official website; please confirm when booking.</p>
    <div className="tabs" aria-label="Featured rooms">{featuredRooms.map((x,n)=><button key={x.id} aria-pressed={n===i} onClick={()=>setI(n)}>{x.name}</button>)}</div>
    <div className="roomActions">
     <a className="btn" href={`/booking/${r.id}/`}>View room details <span aria-hidden="true">↗</span></a>
     <a className="underLink roomAllLink" href="/booking/">View all rooms <span aria-hidden="true">↗</span></a>
    </div>
   </div>
   <Photo name={r.id} image={r.image} label={r.name} className="big fade"/>
  </div>
 </section>;
}
