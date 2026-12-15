import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const statusColors = {
  pending: "bg-yellow-500/20 text-yellow-300",
  verified: "bg-blue-500/20 text-blue-300",
  approved: "bg-green-500/20 text-green-300",
  declined: "bg-red-500/20 text-red-300",
  completed: "bg-gray-500/20 text-gray-300",
};

export default function AdminViewings() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("adminToken");

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/viewing/get", { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      setRows(Array.isArray(data) ? data : []);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const changeStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/viewing/status/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      load();
    } catch { alert("Could not update"); }
  };

  const resend = async (id) => {
    try {
      const res = await fetch(`/api/viewing/resend/${id}`, { method: "POST", headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error();
      alert("Email resent");
    } catch { alert("Could not resend"); }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-32 pb-16 text-white">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-3xl font-bold">Self-Viewing Requests</h1>
        <Link to="/admin" className="bg-[#E5E4E2] text-black px-4 py-2 rounded hover:bg-white">← Back to dashboard</Link>
      </div>

      {loading ? (<p className="text-gray-500">Loading…</p>) : rows.length === 0 ? (
        <p className="text-gray-500">No viewing requests yet.</p>
      ) : (
        <div className="bg-[#111] border border-gray-800 rounded-lg shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#1a1a1a] text-gray-300 text-left">
              <tr>
                <th className="p-3">Ref</th><th className="p-3">Visitor</th><th className="p-3">Property</th>
                <th className="p-3">Preferred</th><th className="p-3">Alternate</th><th className="p-3">Visitors</th>
                <th className="p-3">ID</th><th className="p-3">Status</th><th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((v) => (
                <tr key={v._id} className="border-t border-gray-800 align-top">
                  <td className="p-3 font-mono text-xs">{v.bookingRef}</td>
                  <td className="p-3"><div className="font-medium">{v.fullName}</div><div className="text-xs text-gray-500">{v.email}</div><div className="text-xs text-gray-500">{v.phone}</div></td>
                  <td className="p-3">{v.listingTitle}</td>
                  <td className="p-3 text-xs">{v.preferredDate}<br/>{v.preferredTime}</td>
                  <td className="p-3 text-xs">{v.alternateDate || "—"}<br/>{v.alternateTime || ""}</td>
                  <td className="p-3">{v.visitors}</td>
                  <td className="p-3"><a href={v.idFilePath} target="_blank" rel="noreferrer" className="text-[#E5E4E2] hover:underline text-xs">View ID</a></td>
                  <td className="p-3"><span className={`text-xs px-2 py-1 rounded capitalize ${statusColors[v.status]}`}>{v.status}</span></td>
                  <td className="p-3">
                    <select value={v.status} onChange={(e) => changeStatus(v._id, e.target.value)} className="text-xs bg-[#1a1a1a] text-white border border-gray-700 rounded px-1 py-1 mb-1">
                      <option value="pending">Pending</option><option value="verified">Verified</option>
                      <option value="approved">Approved</option><option value="declined">Declined</option>
                      <option value="completed">Completed</option>
                    </select>
                    <button onClick={() => resend(v._id)} className="block text-[#E5E4E2] hover:underline text-xs">Resend email</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
