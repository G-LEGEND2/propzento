export default function Footer() {
  return (
    <footer className="bg-black text-[#B9C7BC] py-16 border-t border-[#2A5544]/60">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-2xl font-serif text-white tracking-widest uppercase mb-2">PROPZENTO</h3>
          <p className="text-xs tracking-widest text-[#E8DCC8] uppercase">Your Next Property Starts Here.</p>
        </div>
        <div className="text-xs tracking-widest uppercase space-y-3">
          <a href="tel:+18478615274" className="block hover:text-white transition">847-861-5274</a>
          <a href="mailto:info@propzento.com" className="block hover:text-white transition">info@propzento.com</a>
        </div>
        <div className="text-xs tracking-widest uppercase text-right">
          <p>8151 W 183rd St</p>
          <p>Tinley Park, IL 60487</p>
        </div>
      </div>
      <div className="text-center text-[10px] tracking-widest text-gray-600 mt-16 uppercase">
        © {new Date().getFullYear()} Propzento. All Rights Reserved.
      </div>
    </footer>
  );
}
