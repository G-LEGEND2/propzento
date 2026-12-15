import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const admin = localStorage.getItem("adminToken");
  const isAdminPage = location.pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
    window.location.reload();
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${scrolled || location.pathname !== '/' ? 'bg-black/90 py-4 shadow-lg' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Propzento" className="h-14 w-auto object-contain" onError={(e)=>e.target.style.display='none'} />
          <div>
            <span className="text-xl md:text-2xl font-serif tracking-widest text-white uppercase">PROPZENTO</span>
            <span className="block text-[10px] tracking-[0.3em] text-[#E5E4E2] uppercase">Real Estate</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-xs tracking-widest uppercase">
          <Link to="/" className="hover:text-[#E5E4E2] transition-colors">Home</Link>
          <Link to="/search" className="hover:text-[#E5E4E2] transition-colors">Properties</Link>
          <Link to="/about" className="hover:text-[#E5E4E2] transition-colors">About</Link>
          <Link to="/contact" className="hover:text-[#E5E4E2] transition-colors">Contact</Link>
          <Link to="/career" className="hover:text-[#E5E4E2] transition-colors">Career</Link>
          {admin && !isAdminPage && (
            <Link to="/admin" className="text-[#E5E4E2] hover:text-white transition-colors">Dashboard</Link>
          )}
          {admin && isAdminPage && (
            <button onClick={logout} className="text-red-500 hover:text-red-400 transition-colors">Logout</button>
          )}
        </nav>
      </div>
    </header>
  );
}
