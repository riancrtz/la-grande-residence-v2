import {useState} from 'react';
import {amenities,galleryImages,travelTimes} from '../data.js';
import Photo from './Photo.jsx';
import AmenityCard from './AmenityCard.jsx';

export const About=()=><section id="about" className="about wrap reveal">
 <div className="aboutCopy">
  <p className="eyebrow">LA GRANDE RESIDENCE</p>
  <h2>Where Luxury<br/><em>Meets Comfort</em></h2>
  <p>Enjoy a relaxing stay with welcoming spaces and pools designed for leisure.</p>
  <div className="propertyFacts"><div><strong>200+</strong><span>Luxury Rooms</span></div><div><strong>24/7</strong><span>Concierge</span></div></div>
 </div>
 <div className="aboutVisual"><Photo name="about" label="La Grande Residence interior"/><span>LA GRANDE RESIDENCE</span></div>
</section>;

export function Experiences(){
 return <section id="experiences" className="experiences dark reveal">
  <div className="experienceHeading"><div><p className="eyebrow">AMENITIES</p><h2>Everything<br/><em>You Need</em></h2></div><p>Explore a selection of the residence’s facilities, services, and dining venues.</p></div>
  <div className="amenityGrid">{amenities.slice(0,4).map((item,index)=><AmenityCard item={item} index={index} linkToAmenities key={item.id}/>)}</div>
  <a className="underLink amenitiesLink" href="/amenities/">Explore all amenities <span aria-hidden="true">↗</span></a>
 </section>;
}

const guestNotes=[
 {name:'Aerel Amor Cabrales',summary:'Returned for another stay and praised the rooftop views, amenities, and helpful staff.'},
 {name:'Yern Belardo',summary:'Enjoyed the elegant setting and the view.'},
 {name:'Anita Meier',summary:'Highlighted the apartments, three pools, gym, massage service, and rooftop bar.'},
 {name:'Leah Nucaza',summary:'Praised the views, well-kept facilities, and welcoming staff.'}
];

export const Testimonials=()=><section id="testimonials" className="testimonials dark reveal">
 <div className="wrap">
  <div className="sectionHeading"><div><p className="eyebrow">TESTIMONIALS</p><h2>Trusted by<br/><em>Our Guests</em></h2></div><p>Guest feedback featured on the official La Grande Residence website.</p></div>
  <div className="reviewGrid">{guestNotes.map(guest=><article className="guestNote" key={guest.name}>
   <span className="reviewMark" aria-hidden="true">“</span><p>{guest.summary}</p><div><strong>{guest.name}</strong><span>Guest Review</span></div>
  </article>)}</div>
 </div>
</section>;

export const Gallery=({page=false})=><section id={page?undefined:'gallery'} className={`gallerySection dark reveal${page?' galleryPage':''}`}>
 <div className="wrap">
  <div className="sectionHeading"><div><p className="eyebrow">OUR GALLERY</p><h2>Experience &<br/><em>Memories</em></h2></div><p>A selection of moments from the La Grande Residence community, events, and team.</p></div>
  <div className="galleryGrid">{galleryImages.map((item,index)=><figure className="galleryCard" tabIndex="0" key={item.image}>
   <Photo image={item.image} label={`La Grande Residence ${item.category.toLowerCase()} gallery`}/>
   <figcaption><span>0{index+1}</span>{item.category}<b aria-hidden="true">↗</b></figcaption>
  </figure>)}</div>
  {!page&&<a className="underLink galleryLink" href="/gallery/">View the full gallery <span aria-hidden="true">↗</span></a>}
 </div>
</section>;

export function Directions(){
 const [selected,setSelected]=useState(0),route=travelTimes[selected];
 return <section id="directions" className="directions wrap reveal">
  <div className="sectionHeading"><div><p className="eyebrow">DIRECTION</p><h2>How to get to<br/><em>La Grande Residence</em></h2></div><p>Plan your route from nearby destinations in Angeles City and beyond.</p></div>
  <div className="directionPanel">
   <div className="directionCopy">
    <div className="directionTabs" aria-label="Select your starting point">{travelTimes.map((item,index)=><button key={item.place} aria-pressed={selected===index} onClick={()=>setSelected(index)}>{item.place}</button>)}</div>
    <p className="eyebrow">ESTIMATED TRAVEL TIME FROM {route.place.toUpperCase()}</p>
    <h3>{route.time}</h3>
    <div className="shuttleInfo"><p className="eyebrow">LA GRANDE SHUTTLE SERVICE</p><p>Shuttle service is available for a fee. Contact the residence in advance for rates and reservations.</p><a className="underLink" href="tel:+639223758679">Contact reservations <span aria-hidden="true">↗</span></a></div>
   </div>
   <div className="addressCard"><span className="eyebrow">LOCATION</span><h3>La Grande<br/>Residence</h3><p>46 Sarmiento Street, Plaridel 1, Malabanias,<br/>Angeles City, Pampanga, Philippines</p><a className="btn" href="https://www.google.com/maps/dir//La+Grande+Residence,+46+Sarmiento+Street,+Plaridel+1,+Malabanias,+Angeles+City,+Pampanga,+Philippines" target="_blank" rel="noreferrer">Directions <span aria-hidden="true">↗</span></a></div>
  </div>
 </section>;
}

export const Footer=()=><footer id="contact" className="dark">
 <div className="wrap">
  <div className="footerTop"><div><p className="eyebrow">LA GRANDE RESIDENCE</p><h2>The place that<br/><em>connects us all.</em></h2></div><a className="btn" href="/booking/">Book Now <span aria-hidden="true">↗</span></a></div>
  <div className="footerDetails">
   <div><h3>Contact</h3><a href="tel:+639223758679">+63 922 375 8679</a><a href="tel:+63454972572">045-4972572</a><a href="mailto:reservations@lagranderesidence.com">reservations@lagranderesidence.com</a></div>
   <div><h3>Marketing</h3><a href="tel:+639399363647">+63 939 936 3647</a><a href="mailto:marketing@lagranderesidence.com">marketing@lagranderesidence.com</a></div>
   <div><h3>Location</h3><p>46 Sarmiento Street, Plaridel 1, Malabanias,<br/>Angeles City, Pampanga, Philippines</p><a href="https://www.google.com/maps/dir//La+Grande+Residence,+46+Sarmiento+Street,+Plaridel+1,+Malabanias,+Angeles+City,+Pampanga,+Philippines" target="_blank" rel="noreferrer">Directions ↗</a></div>
   <div><h3>Follow</h3><a href="https://www.instagram.com/lagranderesidence/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/2016LGResidence/" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://www.youtube.com/@lagranderesidence7727" target="_blank" rel="noreferrer">YouTube ↗</a></div>
  </div>
  <div className="footerCopyright">© 2026 La Grande Residence</div>
 </div>
</footer>;
