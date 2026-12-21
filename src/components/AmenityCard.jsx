import Photo from './Photo.jsx';

export default function AmenityCard({item,index=0,linkToAmenities=false}){
 const content=<>
  <Photo name={item.id} image={item.image} label={item.name}/>
  <div className="amenityCardBody">
   <span className="stripNumber">{String(index+1).padStart(2,'0')} · {item.category}</span>
   <h3>{item.name}</h3>
   <p>{item.subtitle}</p>
  </div>
  <div className="amenityReveal" aria-label={`${item.name} details`}>
   <span>Hours</span><strong>{item.hours}</strong>
   <span>Location</span><strong>{item.location}</strong>
  </div>
 </>;

 return linkToAmenities
  ? <a className="amenityCard" href="/amenities/" aria-label={`Explore all amenities, including ${item.name}`}>{content}</a>
  : <article className="amenityCard" tabIndex="0">{content}</article>;
}
