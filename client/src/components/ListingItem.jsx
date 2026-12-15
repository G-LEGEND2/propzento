import { Link } from "react-router-dom";

export default function ListingItem({ listing }) {
  const img = listing.images?.[0] || "";
  return (
    <Link to={`/listing/${listing._id}`} className="group block">
      <div className="aspect-[4/5] overflow-hidden bg-[#163B30] relative">
        <img src={img} alt={listing.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] tracking-widest text-[#E8DCC8] uppercase border border-[#E8DCC8]/30">
          {listing.status}
        </div>
      </div>
      <div className="pt-5 pb-4 border-b border-[#2A5544]/60 group-hover:border-[#E8DCC8]/50 transition-colors">
        <h3 className="text-xl font-serif text-white font-semibold mb-1 truncate">{listing.title}</h3>
        <p className="text-xs text-[#B9C7BC] tracking-widest uppercase mb-3">{listing.location}</p>
        <div className="flex justify-between items-center">
          <p className="text-lg font-light text-[#E8DCC8]">${Number(listing.price).toLocaleString()}</p>
          <p className="text-xs text-[#8FA396] uppercase tracking-widest">{listing.type === 'rent' ? 'For Rent' : 'For Sale'}</p>
        </div>
      </div>
    </Link>
  );
}
