import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function SelfViewingSchedule() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [alternateDate, setAlternateDate] = useState("");
  const [alternateTime, setAlternateTime] = useState("");

  useEffect(() => {
    fetch(`/api/listing/get/${id}`).then((r) => r.json()).then(setListing).catch(() => {});
  }, [id]);

  const next = (e) => {
    e.preventDefault();
    if (!preferredDate || !preferredTime) return;
    const qs = new URLSearchParams({ pd: preferredDate, pt: preferredTime, ad: alternateDate, at: alternateTime }).toString();
    navigate(`/self-viewing/form/${id}?${qs}`);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pt-32 pb-16 text-white">
      <div className="bg-[#111] border border-gray-800 rounded-lg shadow-xl p-6 md:p-10">
        <p className="text-[#E5E4E2] text-xs tracking-[0.25em] uppercase mb-2">Ready to schedule your viewing?</p>
        <h1 className="text-3xl font-serif mb-1">Choose date & time</h1>
        <p className="text-gray-400 mb-8">{listing ? listing.title : "Loading…"}</p>

        <form onSubmit={next} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-400 uppercase tracking-widest mb-2">Preferred date *</label>
            <input type="date" required min={new Date().toISOString().split("T")[0]} value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#E5E4E2]" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 uppercase tracking-widest mb-2">Preferred time *</label>
            <input type="time" required value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#E5E4E2]" />
          </div>
          <div className="border-t border-gray-800 pt-6">
            <p className="text-sm text-gray-500 uppercase tracking-widest mb-3">Alternate date & time (optional)</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="date" min={new Date().toISOString().split("T")[0]} value={alternateDate} onChange={(e) => setAlternateDate(e.target.value)} className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#E5E4E2]" />
              <input type="time" value={alternateTime} onChange={(e) => setAlternateTime(e.target.value)} className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#E5E4E2]" />
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Link to={`/self-viewing/terms/${id}`} className="px-5 py-3 border border-gray-700 rounded text-gray-300 hover:border-white hover:text-white transition">Back</Link>
            <button type="submit" disabled={!preferredDate || !preferredTime} className="flex-1 bg-[#E5E4E2] hover:bg-white text-black font-bold uppercase tracking-widest text-sm py-3 rounded disabled:opacity-40 disabled:cursor-not-allowed transition">Next</button>
          </div>
        </form>
      </div>
    </div>
  );
}
