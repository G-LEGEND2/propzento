import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const appStatusColors = {
  new: "bg-yellow-500/20 text-yellow-300",
  contacted: "bg-blue-500/20 text-blue-300",
  hired: "bg-green-500/20 text-green-300",
  rejected: "bg-red-500/20 text-red-300",
};

export default function AdminCareer() {
  const [settings, setSettings] = useState(null);
  const [applications, setApplications] = useState([]);
  const [waitlist, setWaitlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formUrlDraft, setFormUrlDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  // writeup editor
  const [newTopic, setNewTopic] = useState("");
  const [newNote, setNewNote] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTopic, setEditTopic] = useState("");
  const [editNote, setEditNote] = useState("");
  const [writeupMsg, setWriteupMsg] = useState("");

  const token = localStorage.getItem("adminToken");

  const load = async () => {
    setLoading(true);
    try {
      const [sRes, aRes, wRes] = await Promise.all([
        fetch("/api/career/settings"),
        fetch("/api/career/applications", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("/api/career/waitlist", { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      const s = await sRes.json();
      const a = await aRes.json();
      const w = await wRes.json();
      setSettings(s);
      setFormUrlDraft(s.formUrl || "");
      setApplications(Array.isArray(a) ? a : []);
      setWaitlist(Array.isArray(w) ? w : []);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const saveSettings = async (updates) => {
    setSaving(true); setMsg("");
    try {
      const res = await fetch("/api/career/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setSettings(data); setMsg("✅ Saved");
    } catch (e) { setMsg("❌ " + e.message); }
    setSaving(false);
  };

  const toggleOpen = async () => saveSettings({ isOpen: !settings.isOpen });
  const saveUrl = async () => saveSettings({ formUrl: formUrlDraft.trim() });
  const clearUrl = async () => {
    if (!confirm("Delete the form URL?")) return;
    setFormUrlDraft("");
    await saveSettings({ formUrl: "" });
  };
  const toggleSelfie = async () => saveSettings({ requireSelfie: !settings.requireSelfie });

  // write-ups
  const addWriteup = async () => {
    if (!newTopic.trim() || !newNote.trim()) { setWriteupMsg("Topic and note required"); return; }
    try {
      const res = await fetch("/api/career/writeups", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ topic: newTopic, note: newNote }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setSettings(data);
      setNewTopic(""); setNewNote("");
      setWriteupMsg("✅ Added");
    } catch (e) { setWriteupMsg("❌ " + e.message); }
  };

  const startEdit = (w) => { setEditId(w._id); setEditTopic(w.topic); setEditNote(w.note); };

  const saveEdit = async (id) => {
    try {
      const res = await fetch(`/api/career/writeups/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ topic: editTopic, note: editNote }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setSettings(data);
      setEditId(null);
      setWriteupMsg("✅ Updated");
    } catch (e) { setWriteupMsg("❌ " + e.message); }
  };

  const deleteWriteup = async (id) => {
    if (!confirm("Delete this write-up?")) return;
    try {
      const res = await fetch(`/api/career/writeups/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setSettings(data);
      setWriteupMsg("Deleted");
    } catch (e) { setWriteupMsg("❌ " + e.message); }
  };

  const updateApp = async (id, status) => {
    try {
      const res = await fetch(`/api/career/applications/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      load();
    } catch { alert("Could not update"); }
  };

  const deleteApp = async (id) => {
    if (!confirm("Delete this application?")) return;
    try {
      const res = await fetch(`/api/career/applications/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error();
      load();
    } catch { alert("Could not delete"); }
  };

  const deleteWait = async (id) => {
    if (!confirm("Delete this email?")) return;
    try {
      const res = await fetch(`/api/career/waitlist/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error();
      load();
    } catch { alert("Could not delete"); }
  };

  if (loading || !settings) return <p className="p-8 text-[#8FA396] pt-32">Loading…</p>;

  const writeups = settings.writeups || [];

  return (
    <div className="max-w-6xl mx-auto px-4 pt-32 pb-16 text-white">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-3xl font-bold">Career Settings</h1>
        <Link to="/admin" className="bg-[#E8DCC8] text-black px-4 py-2 rounded hover:bg-white">← Back to dashboard</Link>
      </div>

      <div className="bg-[#163B30] border border-[#2A5544] rounded-lg shadow-xl p-6 mb-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Career Form Status</h2>
            <p className="text-sm text-[#B9C7BC]">Currently: <span className={settings.isOpen ? "text-green-400 font-semibold" : "text-red-400 font-semibold"}>{settings.isOpen ? "OPEN" : "CLOSED"}</span></p>
          </div>
          <button onClick={toggleOpen} disabled={saving} className={`px-6 py-3 rounded font-bold uppercase tracking-widest text-sm transition ${settings.isOpen ? "bg-red-600 hover:bg-red-700 text-white" : "bg-green-600 hover:bg-green-700 text-white"}`}>{settings.isOpen ? "Close Career Form" : "Open Career Form"}</button>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-2">Application Form URL</h2>
          <p className="text-sm text-[#B9C7BC] mb-3">Paste the URL of your Google Form (or any form). Users will be sent here after submitting their ID.</p>
          <div className="flex gap-2 flex-wrap">
            <input type="url" value={formUrlDraft} onChange={(e) => setFormUrlDraft(e.target.value)} placeholder="https://forms.gle/..." className="flex-1 min-w-[260px] bg-[#1C4739] border border-[#2A5544] rounded px-4 py-2 text-white focus:outline-none focus:border-[#E8DCC8]" />
            <button onClick={saveUrl} disabled={saving} className="bg-[#E8DCC8] text-black px-4 py-2 rounded hover:bg-white disabled:opacity-40 font-bold uppercase tracking-widest text-xs">Save URL</button>
            {settings.formUrl && (
              <>
                <a href={settings.formUrl} target="_blank" rel="noreferrer" className="border border-[#E8DCC8] text-[#E8DCC8] px-4 py-2 rounded hover:bg-[#E8DCC8] hover:text-black">Open ↗</a>
                <button onClick={clearUrl} className="text-red-400 px-3 py-2 hover:underline">Delete URL</button>
              </>
            )}
          </div>
          {settings.formUrl && <p className="text-xs text-[#8FA396] mt-2 break-all">Current: <b className="text-[#D6DFD6]">{settings.formUrl}</b></p>}
        </div>

        <div className="flex items-center justify-between border-t border-[#2A5544] pt-4">
          <div>
            <h2 className="text-lg font-bold">Require "Photo holding ID"</h2>
            <p className="text-sm text-[#B9C7BC]">If ON, applicants must upload a selfie holding their ID (in addition to front/back).</p>
          </div>
          <button onClick={toggleSelfie} disabled={saving} className={`px-6 py-2 rounded font-bold uppercase tracking-widest text-xs ${settings.requireSelfie ? "bg-green-600 text-white" : "bg-gray-700 text-gray-300"}`}>{settings.requireSelfie ? "ON" : "OFF"}</button>
        </div>

        {msg && <p className="text-sm text-[#D6DFD6]">{msg}</p>}
      </div>

      {/* Write-ups editor */}
      <div className="bg-[#163B30] border border-[#2A5544] rounded-lg shadow-xl p-6 mb-6">
        <h2 className="text-lg font-bold mb-1">Career Page Write-ups</h2>
        <p className="text-sm text-[#8FA396] mb-4">People see these topics &amp; notes on the Career page <b>before</b> the Proceed button — whether career is open or closed.</p>

        {writeups.length === 0 ? (
          <p className="text-[#8FA396] mb-4">No write-ups yet. Add the first one below.</p>
        ) : (
          <div className="space-y-3 mb-6">
            {writeups.map((w) => (
              <div key={w._id} className="bg-[#1C4739] border border-[#2A5544] rounded p-4">
                {editId === w._id ? (
                  <div className="space-y-2">
                    <input value={editTopic} onChange={(e) => setEditTopic(e.target.value)} placeholder="Topic" className="w-full bg-[#0A1F19] border border-[#2A5544] rounded px-3 py-2 font-bold text-white" />
                    <textarea value={editNote} onChange={(e) => setEditNote(e.target.value)} placeholder="Note" rows={3} className="w-full bg-[#0A1F19] border border-[#2A5544] rounded px-3 py-2 text-white" />
                    <div className="flex gap-2">
                      <button onClick={() => saveEdit(w._id)} className="bg-[#E8DCC8] text-black px-4 py-1 rounded text-sm font-bold">Save</button>
                      <button onClick={() => setEditId(null)} className="border border-[#2A5544] px-4 py-1 rounded text-sm text-[#D6DFD6]">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-[#E8DCC8]">{w.topic}</h3>
                      <p className="text-[#D6DFD6] whitespace-pre-wrap text-sm mt-1">{w.note}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => startEdit(w)} className="text-[#E8DCC8] text-sm hover:underline">Edit</button>
                      <button onClick={() => deleteWriteup(w._id)} className="text-red-400 text-sm hover:underline">Delete</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="border-t border-[#2A5544] pt-4 space-y-2">
          <p className="text-sm font-semibold text-[#D6DFD6]">Add new write-up</p>
          <input value={newTopic} onChange={(e) => setNewTopic(e.target.value)} placeholder="Topic (bold title)" className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-4 py-2 text-white" />
          <textarea value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Note (the description under the topic)" rows={3} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-4 py-2 text-white" />
          <button onClick={addWriteup} className="bg-[#E8DCC8] text-black px-5 py-2 rounded font-bold uppercase tracking-widest text-xs">+ Add Write-up</button>
          {writeupMsg && <p className="text-sm text-[#D6DFD6]">{writeupMsg}</p>}
        </div>
      </div>

      {/* Applications */}
      <div className="bg-[#163B30] border border-[#2A5544] rounded-lg shadow overflow-x-auto mb-6">
        <h2 className="text-lg font-bold p-4 border-b border-[#2A5544]">ID Submissions</h2>
        {applications.length === 0 ? (<p className="p-4 text-[#8FA396]">No submissions yet.</p>) : (
          <table className="w-full text-sm">
            <thead className="bg-[#1C4739] text-[#D6DFD6] text-left">
              <tr>
                <th className="p-3">Date</th><th className="p-3">ID Front</th><th className="p-3">ID Back</th>
                <th className="p-3">Selfie</th><th className="p-3">Status</th><th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((a) => (
                <tr key={a._id} className="border-t border-[#2A5544] align-top">
                  <td className="p-3 text-xs">{new Date(a.createdAt).toLocaleString()}</td>
                  <td className="p-3"><a href={a.idFrontPath} target="_blank" rel="noreferrer" className="text-[#E8DCC8] hover:underline text-xs font-semibold">View Front</a></td>
                  <td className="p-3"><a href={a.idBackPath} target="_blank" rel="noreferrer" className="text-[#E8DCC8] hover:underline text-xs font-semibold">View Back</a></td>
                  <td className="p-3">{a.selfiePath ? (<a href={a.selfiePath} target="_blank" rel="noreferrer" className="text-[#E8DCC8] hover:underline text-xs font-semibold">View Selfie</a>) : (<span className="text-[#8FA396] text-xs">—</span>)}</td>
                  <td className="p-3"><span className={`text-xs px-2 py-1 rounded capitalize ${appStatusColors[a.status]}`}>{a.status}</span></td>
                  <td className="p-3">
                    <select value={a.status} onChange={(e) => updateApp(a._id, e.target.value)} className="text-xs bg-[#1C4739] text-white border border-[#2A5544] rounded px-1 py-1 mb-1">
                      <option value="new">New</option><option value="contacted">Contacted</option>
                      <option value="hired">Hired</option><option value="rejected">Rejected</option>
                    </select>
                    <button onClick={() => deleteApp(a._id)} className="block text-red-400 hover:underline text-xs">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Waitlist */}
      <div className="bg-[#163B30] border border-[#2A5544] rounded-lg shadow overflow-x-auto">
        <h2 className="text-lg font-bold p-4 border-b border-[#2A5544]">Career Waitlist Emails</h2>
        {waitlist.length === 0 ? (<p className="p-4 text-[#8FA396]">No emails yet.</p>) : (
          <table className="w-full text-sm">
            <thead className="bg-[#1C4739] text-[#D6DFD6] text-left">
              <tr><th className="p-3">Email</th><th className="p-3">Date</th><th className="p-3">Actions</th></tr>
            </thead>
            <tbody>
              {waitlist.map((w) => (
                <tr key={w._id} className="border-t border-[#2A5544]">
                  <td className="p-3">{w.email}</td>
                  <td className="p-3 text-xs">{new Date(w.createdAt).toLocaleString()}</td>
                  <td className="p-3"><button onClick={() => deleteWait(w._id)} className="text-red-400 hover:underline text-xs">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
