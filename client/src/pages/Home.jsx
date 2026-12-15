import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ListingItem from "../components/ListingItem.jsx";

const HERO_IMAGES = ["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg", "/hero-4.jpg", "/hero-5.jpg"];

export default function Home() {
  const [listings, setListings] = useState([]);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide(p => (p + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    fetch("/api/listing/get?limit=6")
      .then(res => res.json())
      .then(data => setListings(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, []);

  return (
    <div>
      <section className="hero-luxury">
        {HERO_IMAGES.map((img, i) => (
          <div key={i} className={`hero-luxury-slide ${i === slide ? "active" : ""}`} style={{ backgroundImage: `url(${img})` }} />
        ))}

        <div className="absolute inset-0 flex items-end pb-32 z-10">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight max-w-3xl">
              Find Your Place.<br/><span className="italic text-[#E8DCC8]">Discover</span> Your Possibilities.
            </h1>
            <div className="flex items-center gap-6">
              <Link to="/search" className="bg-white text-black px-8 py-4 text-xs tracking-widest uppercase font-semibold hover:bg-[#E8DCC8] transition-all">
                Explore Properties
              </Link>
              <div className="hidden md:block h-[1px] w-24 bg-[#E8DCC8]"></div>
              <p className="text-white/70 text-sm tracking-wider uppercase">Tinley Park, Illinois</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <span className="text-[#E8DCC8] text-xs tracking-[0.3em] uppercase mb-3 block">Featured Opportunities</span>
          <h2 className="text-4xl font-serif text-white">Available Properties</h2>
        </div>

        {listings.length === 0 ? (
          <p className="text-center text-[#8FA396] font-light">New properties arriving soon.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {listings.map(l => <ListingItem key={l._id} listing={l} />)}
          </div>
        )}
      </section>
    </div>
  );
}
