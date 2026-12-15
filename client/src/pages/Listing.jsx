import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaBed, FaBath, FaToilet, FaPlayCircle, FaCheckCircle, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Listing() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await fetch(`/api/listing/get/${id}`);
        setListing(await res.json());
      } catch (e) { console.error(e); }
      setLoading(false);
      try {
        const r = await fetch(`/api/listing/increment-view/${id}`, { method: "POST" });
        if (r.ok) { const { views } = await r.json(); setListing((prev) => (prev ? { ...prev, views } : prev)); }
      } catch (err) {}
    };
    fetchListing();
  }, [id]);

  if (loading) return <p className="p-8 text-gray-500 pt-32">Loading…</p>;
  if (!listing || listing.message) return <p className="p-8 text-red-600 pt-32">Listing not found.</p>;

  const images = listing.images || [];

  return (
    <div className="max-w-6xl mx-auto px-4 pt-32 pb-16 text-white">
      
      {/* Image Gallery */}
      <div className="bg-[#111] border border-gray-800 rounded-lg overflow-hidden mb-6 shadow-xl">
        <div className="relative bg-black">
          {images.length > 0 ? (
            <>
              <img src={images[currentImg]} alt={listing.title} className="w-full max-h-[550px] object-contain mx-auto" />
              {images.length > 1 && (
                <>
                  <button onClick={() => setCurrentImg((p) => (p - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-[#E5E4E2] hover:text-black rounded-full w-10 h-10 font-bold transition">‹</button>
                  <button onClick={() => setCurrentImg((p) => (p + 1) % images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-[#E5E4E2] hover:text-black rounded-full w-10 h-10 font-bold transition">›</button>
                  <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">{currentImg + 1} / {images.length}</span>
                </>
              )}
            </>
          ) : <p className="text-white text-center py-20">No image</p>}
        </div>
        {images.length > 1 && (
          <div className="flex gap-2 p-3 overflow-x-auto bg-[#050505] border-t border-gray-800">
            {images.map((img, i) => (
              <img key={i} src={img} onClick={() => setCurrentImg(i)} alt="thumb" className={`w-20 h-16 object-cover rounded cursor-pointer border-2 ${i === currentImg ? "border-[#E5E4E2]" : "border-transparent"}`} />
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (Details) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#111] border border-gray-800 rounded-lg shadow-xl p-6 md:p-8">
            
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className={`text-xs font-bold px-3 py-1 rounded uppercase tracking-wider ${listing.type === "rent" ? "bg-[#E5E4E2] text-black" : "bg-white text-black"}`}>
                {listing.type === "rent" ? "For Rent" : "For Sale"}
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded capitalize border border-gray-700 text-gray-300">{listing.status}</span>
              <span className="ml-auto text-sm text-gray-500">👁 {listing.views ?? 0} views</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-serif mb-2">{listing.title}</h1>
            <p className="text-gray-400 mb-6 flex items-center gap-2 text-sm uppercase tracking-widest"><FaMapMarkerAlt /> {listing.location}</p>
            
            <p className="text-3xl font-light text-[#E5E4E2] mb-8">
              ${Number(listing.price).toLocaleString()}
              {listing.type === "rent" && <span className="text-sm text-gray-500 font-normal"> /month</span>}
            </p>

            {/* Property Specs Grid */}
            <div className="grid grid-cols-3 gap-3 mb-10">
              <div className="border border-gray-800 bg-[#1a1a1a] rounded-lg p-4 flex flex-col items-center text-center">
                <FaBed className="text-[#E5E4E2] text-2xl mb-2" />
                <p className="font-bold text-xl text-white">{listing.bedrooms || 0}</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Bedrooms</p>
              </div>
              <div className="border border-gray-800 bg-[#1a1a1a] rounded-lg p-4 flex flex-col items-center text-center">
                <FaBath className="text-[#E5E4E2] text-2xl mb-2" />
                <p className="font-bold text-xl text-white">{listing.bathrooms || 0}</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Bathrooms</p>
              </div>
              <div className="border border-gray-800 bg-[#1a1a1a] rounded-lg p-4 flex flex-col items-center text-center">
                <FaToilet className="text-[#E5E4E2] text-2xl mb-2" />
                <p className="font-bold text-xl text-white">{listing.toilets || 0}</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Toilets</p>
              </div>
            </div>

            <h2 className="font-serif text-2xl mb-4 text-white">About this property</h2>
            <p className="whitespace-pre-wrap text-gray-400 font-light leading-relaxed mb-6">{listing.description}</p>
            
            <p className="text-sm text-gray-500 mb-8 border-b border-gray-800 pb-6">
              Listed on {new Date(listing.listedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>

            {/* Amenities */}
            {listing.amenities?.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl mb-4 text-white">Features and amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {listing.amenities.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-300 font-light">
                      <FaCheckCircle className="text-[#E5E4E2] shrink-0" /> {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (Contact Agent Sidebar) */}
        <div className="lg:col-span-1">
          <div className="bg-[#111] border border-gray-800 rounded-lg p-8 sticky top-24 shadow-2xl">
            
            <div className="text-center mb-8">
              <span className="text-[#E5E4E2] text-xs tracking-[0.2em] uppercase block mb-1">Exclusive Access</span>
              <h3 className="font-serif text-2xl text-white">Contact Concierge</h3>
            </div>

            <div className="flex flex-col items-center gap-3 mb-8 border-b border-gray-800 pb-8">
              <div className="w-20 h-20 bg-[#1a1a1a] border border-[#E5E4E2]/30 text-[#E5E4E2] rounded-full flex items-center justify-center text-xl font-serif tracking-widest">
                PZ
              </div>
              <div className="text-center">
                <p className="font-bold text-white tracking-wide">Propzento</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Private Client Group</p>
              </div>
            </div>

            <div className="space-y-3">
              <a href="tel:+18478615274" className="w-full flex items-center justify-between bg-[#E5E4E2] hover:bg-white text-black px-6 py-4 rounded transition-all duration-300">
                <span className="font-bold text-sm tracking-widest uppercase">Call</span>
                <FaPhoneAlt />
              </a>
              
              <a href={`mailto:info@propzento.com?subject=Inquiry about: ${listing.title}`} className="w-full flex items-center justify-between bg-transparent border border-[#E5E4E2] text-[#E5E4E2] hover:bg-[#E5E4E2] hover:text-black px-6 py-4 rounded transition-all duration-300">
                <span className="font-bold text-sm tracking-widest uppercase">Email</span>
                <FaEnvelope />
              </a>

              <Link to={`/self-viewing/terms/${listing._id}`} className="w-full flex items-center justify-between bg-transparent border border-[#E5E4E2] text-[#E5E4E2] hover:bg-[#E5E4E2] hover:text-black px-6 py-4 rounded transition-all duration-300 mt-2"><span className="font-bold text-sm tracking-widest uppercase">Submit Self-View</span><FaCheckCircle /></Link>

              {listing.videoUrl && (
                <a href={listing.videoUrl} target="_blank" rel="noreferrer" className="w-full flex items-center justify-between bg-transparent border border-gray-700 text-gray-400 hover:text-white hover:border-white px-6 py-4 rounded transition-all duration-300 mt-2">
                  <span className="font-bold text-sm tracking-widest uppercase">Video</span>
                  <FaPlayCircle />
                </a>
              )}
            </div>
            
            <p className="text-[10px] text-gray-600 text-center mt-8 tracking-widest uppercase">
              Ref: #{listing._id.slice(-6).toUpperCase()}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
