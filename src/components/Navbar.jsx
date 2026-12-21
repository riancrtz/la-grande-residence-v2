import {useEffect,useState} from 'react';

const links=[
 ['Home','/'],
 ['Book a room','/booking/'],
 ['Amenities','/amenities/'],
 ['Promotions','/promotions/'],
 ['Gallery','/gallery/'],
 ['Location','/location/'],
 ['Contact','/contact/']
];

export default function Navbar(){
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  const closeOnEscape=event=>event.key==='Escape'&&setOpen(false);
  window.addEventListener('keydown',closeOnEscape);
  return()=>window.removeEventListener('keydown',closeOnEscape);
 },[]);
 return <>
  <header className="nav"><a href="/" className="logo"><img src="https://www.lagranderesidence.com/assets/logo.svg" alt="La Grande Residence"/></a></header>
  {open&&<button className="menuBackdrop" aria-label="Close navigation" onClick={()=>setOpen(false)}/>}
  <nav className={`floatingNav${open?' open':''}`} id="site-navigation" aria-label="Main navigation" aria-hidden={!open}>
   <p className="eyebrow">LA GRANDE RESIDENCE</p>
   {links.map(([label,href],index)=><a href={href} key={href} onClick={()=>setOpen(false)}><span>0{index+1}</span>{label}<b aria-hidden="true">↗</b></a>)}
  </nav>
  <button className={`burgerButton${open?' isOpen':''}`} aria-expanded={open} aria-controls="site-navigation" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(value=>!value)}>
   <span/><span/><span/>
  </button>
 </>;
}
