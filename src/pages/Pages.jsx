import {useMemo,useRef,useState} from 'react';
import {amenities,rooms,peso} from '../data.js';
import Photo from '../components/Photo.jsx';
import {Directions,Gallery} from '../components/Sections.jsx';

function PageIntro({eyebrow,title,description}){
 return <section className="pageIntro">
  <p className="eyebrow">{eyebrow}</p>
  <h1>{title}</h1>
  <p>{description}</p>
 </section>;
}

export function BookingPage(){
 const [category,setCategory]=useState('All room types');
 const [phase,setPhase]=useState('All phases');
 const [search,setSearch]=useState('');
 const filtered=useMemo(()=>rooms.filter(room=>
  (category==='All room types'||room.category===category)&&
  (phase==='All phases'||String(room.phase)===phase)&&
  room.name.toLowerCase().includes(search.trim().toLowerCase())
 ),[category,phase,search]);
 const categories=[...new Set(rooms.map(room=>room.category))];
 return <div className="pageShell bookingPage">
  <PageIntro eyebrow="BOOK YOUR STAY" title="Find your room." description="Browse all 26 listed room types, with official capacities and published rates."/>
  <section className="pageContent">
   <div className="roomFilters">
    <label>Search rooms<input type="search" value={search} onChange={event=>setSearch(event.target.value)} placeholder="Room name"/></label>
    <label>Room type<select value={category} onChange={event=>setCategory(event.target.value)}><option>All room types</option>{categories.map(item=><option key={item}>{item}</option>)}</select></label>
    <label>Phase<select value={phase} onChange={event=>setPhase(event.target.value)}><option>All phases</option><option value="1">Phase 1</option><option value="2">Phase 2</option></select></label>
   </div>
   <p className="resultCount" aria-live="polite">{filtered.length} room{filtered.length===1?'':'s'} shown</p>
   <div className="roomCatalog">{filtered.map(room=><article className="roomCard" key={room.id}>
    <div className="roomCardHead"><span className="eyebrow">{room.category}</span><h2>{room.name}</h2><p className="roomPhase">Phase {room.phase}</p></div>
    <div className="roomCardFacts">{room.pax?<span>{room.pax} Pax</span>:null}{room.children?<span>{room.children} Child</span>:null}{!room.pax&&!room.children?<span>Occupancy details on request</span>:null}</div>
    <div className="roomCardRates">
     <p><span>Daily</span><strong>{room.daily?peso(room.daily):'Contact for rate'}</strong></p>
     <p><span>Monthly</span><strong>{room.monthly?peso(room.monthly):'Contact for rate'}</strong></p>
    </div>
    <a className="underLink" href={`/booking/${room.id}/`}>View details &amp; book <span aria-hidden="true">↗</span></a>
   </article>)}</div>
   <p className="rateDisclaimer">Published rates are shown as listed on the official website and may change. Confirm rates and room availability with reservations.</p>
  </section>
 </div>;
}

function RoomReservationPanel({room}){
 const [rateType,setRateType]=useState('daily');
 const [checkIn,setCheckIn]=useState('');
 const [checkOut,setCheckOut]=useState('');
 const [roomCount,setRoomCount]=useState(1);
 const [inquiryHref,setInquiryHref]=useState('');
 const [formError,setFormError]=useState('');
 const dialogRef=useRef(null);
 const today=new Date();
 today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
 const todayString=today.toISOString().slice(0,10);
 const nights=checkIn&&checkOut
  ? Math.max(0,Math.round((Date.parse(`${checkOut}T00:00:00`)-Date.parse(`${checkIn}T00:00:00`))/86400000))
  : 0;
 const rate=room[rateType];
 const estimate=rate&&nights>0
  ? rate*(rateType==='daily'?nights:Math.ceil(nights/30))*roomCount
  : null;

 function submitInquiry(event){
  event.preventDefault();
  setFormError('');
  if(!checkIn||!checkOut||checkOut<=checkIn){
   setFormError('Choose a check-out date after your check-in date.');
   return;
  }
  const form=new FormData(event.currentTarget);
  const guest=`${form.get('firstName')} ${form.get('lastName')}`;
  const body=[
   `Room: ${room.name} (Phase ${room.phase})`,
   `Rate period: ${rateType==='daily'?'Daily':'Monthly'}`,
   `Check-in: ${checkIn}`,
   `Check-out: ${checkOut}`,
   `Number of rooms: ${roomCount}`,
   `Guest: ${guest}`,
   `Email: ${form.get('email')}`,
   `Phone: ${form.get('phone')}`,
   `Voucher code: ${form.get('voucher')||'Not provided'}`,
   `Estimated total: ${estimate?peso(estimate):'Please confirm with reservations'}`
  ].join('\n');
  setInquiryHref(`mailto:reservations@lagranderesidence.com?subject=${encodeURIComponent(`Booking inquiry: ${room.name}`)}&body=${encodeURIComponent(body)}`);
 }

 return <>
  <aside className="roomBookingPanel">
   <p className="eyebrow">ROOM RATES</p>
   <div className="roomRateSummary">
    <p><span>Daily</span><strong>{room.daily?peso(room.daily):'Contact for rate'}</strong></p>
    <p><span>Monthly</span><strong>{room.monthly?peso(room.monthly):'Contact for rate'}</strong></p>
   </div>
   <p className="bookingPanelHint">Choose your dates and send a reservation inquiry.</p>
   <button className="btn bookingOpenButton" type="button" onClick={()=>dialogRef.current.showModal()}>Check availability <span aria-hidden="true">↗</span></button>
  </aside>
  <dialog ref={dialogRef} className="roomBookingDialog" aria-labelledby="bookingDialogTitle" onCancel={()=>dialogRef.current.close()} onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();dialogRef.current.close();}}} onClick={event=>{if(event.target===dialogRef.current)dialogRef.current.close();}}>
   <div className="bookingDialogHeader">
    <div><p className="eyebrow">ONLINE RESERVATION</p><h2 id="bookingDialogTitle">{room.name}</h2><p className="roomPhase">Phase {room.phase}</p></div>
    <button className="bookingDialogClose" type="button" aria-label="Close reservation form" onClick={()=>dialogRef.current.close()}>×</button>
   </div>
   <div className="bookingDialogBody">
    <div className="bookingRateTabs" role="group" aria-label="Choose a rate period">
     <button type="button" aria-pressed={rateType==='daily'} onClick={()=>{setRateType('daily');setInquiryHref('');}}>Daily</button>
     <button type="button" aria-pressed={rateType==='monthly'} onClick={()=>{setRateType('monthly');setInquiryHref('');}}>Monthly</button>
    </div>
    <p className="bookingPanelRate"><strong>{rate?peso(rate):'Contact for rate'}</strong><span>{rateType==='daily'?'per night':'per month'}</span></p>
    <form onSubmit={submitInquiry} onChange={()=>setInquiryHref('')}>
     <p className="bookingFormLabel">Stay details</p>
     <div className="bookingDateFields">
      <label>Check in<input name="checkIn" type="date" min={todayString} value={checkIn} onChange={event=>setCheckIn(event.target.value)} required/></label>
      <label>Check out<input name="checkOut" type="date" min={checkIn||todayString} value={checkOut} onChange={event=>setCheckOut(event.target.value)} required/></label>
     </div>
     <div className="bookingRoomCount">
      <span>Number of rooms</span>
      <div><button type="button" aria-label="Remove one room" disabled={roomCount===1} onClick={()=>setRoomCount(count=>Math.max(1,count-1))}>−</button><output aria-live="polite">{roomCount}</output><button type="button" aria-label="Add one room" onClick={()=>setRoomCount(count=>Math.min(10,count+1))}>+</button></div>
     </div>
     <p className="bookingFormLabel">Guest information</p>
     <div className="bookingGuestFields">
      <label>First name<input name="firstName" autoComplete="given-name" required/></label>
      <label>Last name<input name="lastName" autoComplete="family-name" required/></label>
      <label className="bookingFieldWide">Email address<input name="email" type="email" autoComplete="email" required/></label>
      <label className="bookingFieldWide">Phone number<input name="phone" type="tel" autoComplete="tel" required/></label>
      <label className="bookingFieldWide">Voucher code (optional)<input name="voucher"/></label>
     </div>
     <div className="bookingEstimate">
      <span>{estimate?'Estimated total':'Rate estimate'}</span>
      <strong>{estimate?peso(estimate):rate?'Select stay dates':'Contact for rate'}</strong>
     </div>
     <p className="bookingEstimateNote">Estimate only; availability, final rates, taxes, and fees are confirmed by reservations. Monthly estimates use 30-day periods.</p>
     {formError&&<p className="bookingFormError" role="alert">{formError}</p>}
     <button className="btn bookingSubmit" type="submit">Inquire now <span aria-hidden="true">↗</span></button>
     {inquiryHref&&<p className="bookingInquiryReady" role="status">Your request is ready. <a href={inquiryHref}>Open your email to send it</a>.</p>}
    </form>
   </div>
  </dialog>
 </>;
}

export function RoomDetailPage({roomId}){
 const room=rooms.find(item=>item.id===roomId);
 if(!room){
  return <div className="pageShell"><section className="pageIntro"><p className="eyebrow">ROOM NOT FOUND</p><h1>This room isn’t here.</h1><a className="btn" href="/booking/">Browse all rooms <span aria-hidden="true">↗</span></a></section></div>;
 }
 return <div className="pageShell roomDetailPage">
  <section className="pageIntro roomDetailIntro">
   <div className="roomDetailIntroTop">
    <p className="eyebrow">{room.category}</p>
    <a className="btn roomBackLink" href="/booking/">All rooms <span aria-hidden="true">↗</span></a>
   </div>
   <h1>{room.name}</h1>
   <p className="roomPhase roomDetailPhase">Phase {room.phase}</p>
   <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vitae mauris sed nisi consequat consequat.</p>
  </section>
  <section className="pageContent">
   <div className="roomDetailLayout">
    <div className="roomDetailCopy">
     <div className="roomImagePlaceholder" role="img" aria-label={`${room.name} image placeholder`}><span>ROOM IMAGE PLACEHOLDER</span></div>
     <div className="roomDetailFacts">
      {room.pax&&<span>{room.pax} Adults</span>}
      {room.children&&<span>{room.children} Children</span>}
      {!room.pax&&!room.children&&<span>Capacity on request</span>}
     </div>
     <section className="roomDetailSection">
      <p className="eyebrow">ROOM DETAILS</p>
      <h2>About the room</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sollicitudin, lorem at varius feugiat, sem nisl congue sapien, non consequat sapien nulla vitae lectus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>
     </section>
     <div className="roomRateCards">
      <article><p className="eyebrow">DAILY RATE</p><strong>{room.daily?peso(room.daily):'Contact for rate'}</strong><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p></article>
      <article><p className="eyebrow">MONTHLY RATE</p><strong>{room.monthly?peso(room.monthly):'Contact for rate'}</strong><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p></article>
     </div>
     <section className="roomDetailSection roomFeatures">
      <p className="eyebrow">ROOM FEATURES</p>
      <h2>Included with your stay</h2>
      <ul><li>Lorem ipsum dolor sit amet</li><li>Consectetur adipiscing elit</li><li>Sed do eiusmod tempor incididunt</li><li>Ut labore et dolore magna aliqua</li></ul>
     </section>
     <div className="roomPolicyGrid">
      <article><h3>Pets</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Please contact the residence with questions before booking.</p></article>
      <article><h3>Booking policy</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Reservation details are subject to confirmation by the residence.</p></article>
      <article><h3>Cancellation policy</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Contact reservations to confirm the applicable cancellation terms.</p></article>
     </div>
    </div>
    <RoomReservationPanel room={room}/>
   </div>
   <p className="rateDisclaimer">Published rates may change. The form prepares a booking inquiry and does not confirm availability or complete a reservation.</p>
  </section>
 </div>;
}

export function AmenitiesPage(){
 const [activeIndex,setActiveIndex]=useState(0);
 const viewportRef=useRef(null);
 const cardRefs=useRef([]);
 function updateActiveAmenity(){
  const viewport=viewportRef.current;
  if(!viewport)return;
  const left=viewport.getBoundingClientRect().left;
  let closestIndex=activeIndex;
  let closestDistance=Infinity;
  cardRefs.current.forEach((card,index)=>{
   if(!card)return;
   const distance=Math.abs(card.getBoundingClientRect().left-left);
   if(distance<closestDistance){closestDistance=distance;closestIndex=index;}
  });
  setActiveIndex(current=>current===closestIndex?current:closestIndex);
 }
 return <div className="pageShell amenitiesPage">
  <section className="amenityCarouselSection">
   <header className="amenityCarouselHeader">
    <div><p className="eyebrow">SPACES TO ENJOY</p><h1>Beautiful spaces.<br/>Better days.</h1></div>
    <div className="amenityCarouselIntro">
     <p>Discover pools, wellness spaces, dining, and more at La Grande Residence.</p>
     <p className="amenityCarouselCounter" aria-live="polite">{String(activeIndex+1).padStart(2,'0')} <span aria-hidden="true">—</span> {String(amenities.length).padStart(2,'0')}</p>
    </div>
   </header>
   <div className="amenityCarouselViewport" ref={viewportRef} onScroll={updateActiveAmenity} role="region" aria-label="Amenities carousel" tabIndex={0}>
    <div className="amenityCarouselTrack">
     {amenities.map((item,index)=><article className="amenityCarouselCard" ref={element=>{cardRefs.current[index]=element;}} key={item.id}>
      <Photo name={item.id} image={item.image} label={`${item.name} at La Grande Residence`}/>
      <div className="amenityCarouselCardInfo">
       <p className="amenityCarouselMeta"><span>{String(index+1).padStart(2,'0')}</span>{item.category}</p>
       <div className="amenityCarouselCardDetails">
        <div><h2>{item.name}</h2><p>{item.subtitle}</p></div>
        <dl><div><dt>Hours</dt><dd>{item.hours}</dd></div><div><dt>Location</dt><dd>{item.location}</dd></div></dl>
       </div>
      </div>
     </article>)}
    </div>
   </div>
   <div className="amenityCarouselProgress" aria-hidden="true">
    <div><span style={{transform:`scaleX(${(activeIndex+1)/amenities.length})`}}/></div>
    <p>Swipe or scroll to discover amenities</p>
   </div>
  </section>
 </div>;
}

export function PromotionsPage(){
 return <div className="pageShell promotionsPage">
  <PageIntro eyebrow="PROMOTIONS" title="Offers at La Grande." description="Find current packages and special offers for your stay."/>
  <section className="pageContent">
   <div className="emptyPromos"><span className="promoMark" aria-hidden="true">LG</span><p className="eyebrow">NO ACTIVE PROMOS LISTED</p><h2>Check back soon.</h2><p>There are no current promotions published on the official website. Contact reservations to ask about available rates and offers.</p><a className="btn" href="/contact/">Contact reservations <span aria-hidden="true">↗</span></a></div>
  </section>
 </div>;
}

export function GalleryPage(){return <div className="pageShell"><Gallery page/></div>;}
export function LocationPage(){return <div className="pageShell locationPage"><Directions/></div>;}

export function ContactPage(){
 const requestedRoom=new URLSearchParams(window.location.search).get('room');
 const subject=requestedRoom?`Room inquiry: ${requestedRoom}`:'Reservation inquiry';
 const emailHref=`mailto:reservations@lagranderesidence.com?subject=${encodeURIComponent(subject)}`;
 return <div className="pageShell contactPage">
  <PageIntro eyebrow="CONTACT" title="We’re here to help." description="Contact La Grande Residence for reservations, room questions, and general inquiries."/>
  <section className="pageContent contactGrid">
   <article><p className="eyebrow">RESERVATIONS</p><h2>Plan your stay.</h2><a href="tel:+639223758679">+63 922 375 8679</a><a href="tel:+63454972572">045-4972572</a><a href={emailHref}>reservations@lagranderesidence.com</a>{requestedRoom&&<p className="requestedRoom">Room inquiry: {requestedRoom}</p>}</article>
   <article><p className="eyebrow">MARKETING</p><h2>Let’s connect.</h2><a href="tel:+639399363647">+63 939 936 3647</a><a href="mailto:marketing@lagranderesidence.com">marketing@lagranderesidence.com</a></article>
   <article className="contactAddress"><p className="eyebrow">VISIT US</p><h2>Angeles City.</h2><p>46 Sarmiento Street, Plaridel 1, Malabanias,<br/>Angeles City, Pampanga, Philippines</p><a className="underLink" href="https://www.google.com/maps/dir//La+Grande+Residence,+46+Sarmiento+Street,+Plaridel+1,+Malabanias,+Angeles+City,+Pampanga,+Philippines" target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a></article>
  </section>
 </div>;
}
