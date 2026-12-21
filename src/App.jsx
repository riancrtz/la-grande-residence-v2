import {useEffect,useState} from 'react';
import Navbar from './components/Navbar.jsx';
import Rooms from './components/Rooms.jsx';
import Photo from './components/Photo.jsx';
import {About,Experiences,Testimonials,Gallery,Directions,Footer} from './components/Sections.jsx';
import {AmenitiesPage,BookingPage,ContactPage,GalleryPage,LocationPage,PromotionsPage,RoomDetailPage} from './pages/Pages.jsx';

const currentPath=()=>window.location.pathname.replace(/\/+$/,'')||'/';

function HomePage(){
 return <div id="top">
  <section className="hero" aria-labelledby="hero-title">
   <Photo name="hero" label="La Grande Residence" className="heroImage"/>
   <div className="heroShade"/>
   <div className="heroText">
    <p className="eyebrow">LA GRANDE RESIDENCE <span/> ANGELES CITY</p>
    <h1 id="hero-title">The Place That<br/><em>Connects Us All!</em></h1>
    <p>Great place like home, great family environment, great memories to remember!</p>
    <a className="btn heroCta" href="/booking/">Book Now <span aria-hidden="true">↗</span></a>
   </div>
  </section>
  <About/><Experiences/><Rooms/><Testimonials/><Gallery/><Directions/>
 </div>;
}

export default function App(){
 const [path,setPath]=useState(currentPath);
 useEffect(()=>{
  const onPopState=()=>{setPath(currentPath());window.scrollTo(0,0);};
  const onInternalNavigation=event=>{
   if(!(event.target instanceof Element))return;
   const link=event.target.closest('a[href]');
   if(!link||link.target||link.origin!==window.location.origin)return;
   const nextPath=link.pathname.replace(/\/+$/,'')||'/';
   if(nextPath===currentPath())return;
   event.preventDefault();
   window.history.pushState({},'',link.href);
   setPath(nextPath);
   window.scrollTo(0,0);
  };
  window.addEventListener('popstate',onPopState);
  document.addEventListener('click',onInternalNavigation);
  return()=>{
   window.removeEventListener('popstate',onPopState);
   document.removeEventListener('click',onInternalNavigation);
  };
 },[]);
 useEffect(()=>{
  const elements=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver'in window)){elements.forEach(element=>element.classList.add('seen'));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting&&entry.target.classList.add('seen')),{threshold:.05});
  elements.forEach(element=>observer.observe(element));
  return()=>observer.disconnect();
 },[path]);

 const routes={
  '/':<HomePage/>,
  '/booking':<BookingPage/>,
  '/amenities':<AmenitiesPage/>,
  '/promotions':<PromotionsPage/>,
  '/gallery':<GalleryPage/>,
  '/location':<LocationPage/>,
  '/contact':<ContactPage/>
 };
 const roomDetail=path.match(/^\/booking\/([^/]+)$/);
 const page=roomDetail?<RoomDetailPage roomId={roomDetail[1]}/>:routes[path];
 return <><Navbar/><main key={path}>{page||<div className="pageShell"><section className="pageIntro"><p className="eyebrow">PAGE NOT FOUND</p><h1>This page isn’t here.</h1><a className="btn" href="/">Return home</a></section></div>}</main><Footer/></>;
}
