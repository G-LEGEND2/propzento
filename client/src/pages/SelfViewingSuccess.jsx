import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function SelfViewingSuccess() {
  const { ref } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`/api/viewing/ref/${ref}`).then((r) => r.json()).then(setData).catch(() => {});
  }, [ref]);

  return (
    <div className="max-w-2xl mx-auto px-4 pt-32 pb-16 text-white">
      <div className="bg-[#111] border border-gray-800 rounded-lg shadow-xl p-6 md:p-10 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#E5E4E2] text-black flex items-center justify-center text-3xl font-bold mb-6">✓</div>
        <h1 className="text-3xl font-serif mb-2">Booking received</h1>
        <p className="text-gray-400 mb-8">A confirmation email has been sent to your registered address.</p>
        {data ? (
          <div className="text-left bg-[#1a1a1a] border border-gray-800 rounded p-6 space-y-2 text-sm">
            <p><span className="text-gray-500 uppercase tracking-widest text-xs">Reference:</span> <b>{data.bookingRef}</b></p>
            <p><span className="text-gray-500 uppercase tracking-widest text-xs">Property:</span> {data.listingTitle}</p>
            <p><span className="text-gray-500 uppercase tracking-widest text-xs">Date:</span> {data.preferredDate}</p>
            <p><span className="text-gray-500 uppercase tracking-widest text-xs">Time:</span> {data.preferredTime}</p>
            <p><span className="text-gray-500 uppercase tracking-widest text-xs">Email:</span> {data.email}</p>
            <p><span className="text-gray-500 uppercase tracking-widest text-xs">Status:</span> <span className="capitalize">{data.status}</span></p>
          </div>
        ) : (<p className="text-gray-500">Loading booking…</p>)}
        <Link to="/" className="inline-block mt-8 px-6 py-3 bg-[#E5E4E2] hover:bg-white text-black font-bold uppercase tracking-widest text-sm rounded">Back to home</Link>
      </div>
    </div>
  );
}
