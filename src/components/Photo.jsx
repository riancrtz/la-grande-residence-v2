const photos={
 hero:'https://www.lagranderesidence.com/assets/bg.webp',
 about:'https://www.lagranderesidence.com/assets/homepage-15th.webp',
 'ground-pool':'https://www.lagranderesidence.com/assets/Amenities/ground-floor-pool/1.webp',
 '11th-pool':'https://www.lagranderesidence.com/assets/Amenities/11th-floor-pool/1.webp',
 'rooftop-pool':'https://www.lagranderesidence.com/assets/Amenities/15th-floor-pool/1.webp',
 spa:'https://www.lagranderesidence.com/assets/Amenities/spa/1.webp',
 gaming:'https://www.lagranderesidence.com/assets/Amenities/gaming-room/1.webp',
 gym:'https://www.lagranderesidence.com/assets/Amenities/gym/1.webp',
 'sky-lounge':'https://www.lagranderesidence.com/assets/Amenities/sky-lounge-bar/1.webp',
 'sky-italian':'https://www.lagranderesidence.com/assets/Amenities/sky-lounge-dining/1.webp',
 'coffee-lounge':'https://www.lagranderesidence.com/assets/Amenities/coffee-lounge/1.webp',
 'gentlemens-club':'https://www.lagranderesidence.com/assets/Amenities/gentlemens-club/1.webp'
};

export default function Photo({name,label,className='',image:source}){
 const image=source||photos[name];
 return <div role="img" aria-label={label} className={'photo '+className} style={{backgroundImage:image?`url("${image}")`:'linear-gradient(150deg,#64735a,#303a2e)'}}/>;
}
