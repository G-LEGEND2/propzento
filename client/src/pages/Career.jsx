import { useEffect, useState } from "react";

export default function Career() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [proceeded, setProceeded] = useState(false);

  const [waitEmail, setWaitEmail] = useState("");
  const [waitMsg, setWaitMsg] = useState("");

  const [idFront, setIdFront] = useState(null);
  const [idBack, setIdBack] = useState(null);
  const [selfie, setSelfie] = useState(null);
  const [uploadErr, setUploadErr] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetch("/api/career/settings").then((r) => r.json()).then(setSettings).catch(() => {});
    setLoading(false);
  }, []);

  const submitWaitlist = async (e) => {
    e.preventDefault();
    setWaitMsg("");
    try {
      const res = await fetch("/api/career/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: waitEmail }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setWaitMsg("✅ You're on the list. We'll contact you when applications open.");
      setWaitEmail("");
    } catch (err) { setWaitMsg("❌ " + err.message); }
  };

  const submitIds = async (e) => {
    e.preventDefault();
    setUploadErr("");
    if (!idFront || !idBack) return setUploadErr("Please upload both ID front and back.");
    if (settings.requireSelfie && !selfie) return setUploadErr("Please upload the photo holding your ID.");

    setUploading(true);
    const fd = new FormData();
    fd.append("idFront", idFront);
    fd.append("idBack", idBack);
    if (selfie) fd.append("selfie", selfie);

    try {
      const res = await fetch("/api/career/apply", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");
      if (settings.formUrl) window.location.href = settings.formUrl;
      else setUploadErr("No application form URL configured. Contact admin.");
    } catch (err) { setUploadErr(err.message); }
    setUploading(false);
  };

  if (loading) return <p className="p-8 text-[#8FA396] pt-32">Loading…</p>;
  if (!settings) return <p className="p-8 text-red-400 pt-32">Could not load career status.</p>;

  const hasWriteups = Array.isArray(settings.writeups) && settings.writeups.length > 0;

  // Stage 1 — Write-up screen
  if (hasWriteups && !proceeded) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-32 pb-16 text-white">
        <div className="bg-[#163B30] border border-[#2A5544] rounded-lg shadow-xl p-6 md:p-10">
          <p className="text-[#E8DCC8] text-xs tracking-[0.25em] uppercase mb-2">Careers at Propzento</p>
          <h1 className="text-3xl md:text-4xl font-serif mb-6">Before You Apply</h1>

          <div className="space-y-6 mb-8">
            {settings.writeups.map((w) => (
              <div key={w._id}>
                <h2 className="text-xl font-bold text-[#E8DCC8] mb-2">{w.topic}</h2>
                <p className="text-[#D6DFD6] whitespace-pre-wrap leading-relaxed text-sm">{w.note}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => setProceeded(true)}
            className="w-full bg-[#E8DCC8] hover:bg-white text-black font-bold uppercase tracking-widest text-sm py-3 rounded transition"
          >
            Proceed
          </button>
        </div>
      </div>
    );
  }

  // Stage 2 — Open or Closed
  return (
    <div className="max-w-3xl mx-auto px-4 pt-32 pb-16 text-white">
      <div className="bg-[#163B30] border border-[#2A5544] rounded-lg shadow-xl p-6 md:p-10">
        <p className="text-[#E8DCC8] text-xs tracking-[0.25em] uppercase mb-2">Careers at Propzento</p>
        <h1 className="text-3xl md:text-4xl font-serif mb-4">
          {settings.isOpen ? "Join Our Team" : "Career Applications"}
        </h1>

        {!settings.isOpen ? (
          <>
            <p className="text-[#B9C7BC] mb-6">
              Career applications are currently closed. Check back later, or drop your email so we can contact you when positions open.
            </p>
            <form onSubmit={submitWaitlist} className="space-y-4">
              <div>
                <label className="block text-sm text-[#B9C7BC] uppercase tracking-widest mb-2">Your email address</label>
                <input type="email" required value={waitEmail} onChange={(e) => setWaitEmail(e.target.value)} placeholder="you@example.com" className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-4 py-3 text-white focus:outline-none focus:border-[#E8DCC8]" />
              </div>
              <button type="submit" className="w-full bg-[#E8DCC8] hover:bg-white text-black font-bold uppercase tracking-widest text-sm py-3 rounded transition">Notify Me</button>
              {waitMsg && <p className="text-sm text-[#D6DFD6] bg-[#1C4739] border border-[#2A5544] rounded px-4 py-2">{waitMsg}</p>}
            </form>
          </>
        ) : (
          <>
            <p className="text-[#B9C7BC] mb-6">
              To proceed with your application, please upload your government-issued ID. You will be redirected to the application form on the next step.
            </p>
            <form onSubmit={submitIds} className="space-y-5">
              <div>
                <label className="block text-sm text-[#B9C7BC] uppercase tracking-widest mb-2">ID Front *</label>
                <input type="file" accept="image/*" required onChange={(e) => setIdFront(e.target.files[0])} className="w-full text-sm text-[#D6DFD6] file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-[#E8DCC8] file:text-black file:font-bold file:uppercase file:tracking-widest file:text-xs hover:file:bg-white cursor-pointer" />
              </div>
              <div>
                <label className="block text-sm text-[#B9C7BC] uppercase tracking-widest mb-2">ID Back *</label>
                <input type="file" accept="image/*" required onChange={(e) => setIdBack(e.target.files[0])} className="w-full text-sm text-[#D6DFD6] file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-[#E8DCC8] file:text-black file:font-bold file:uppercase file:tracking-widest file:text-xs hover:file:bg-white cursor-pointer" />
              </div>
              {settings.requireSelfie && (
                <div>
                  <label className="block text-sm text-[#B9C7BC] uppercase tracking-widest mb-2">Photo of you holding your ID *</label>
                  <input type="file" accept="image/*" required onChange={(e) => setSelfie(e.target.files[0])} className="w-full text-sm text-[#D6DFD6] file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-[#E8DCC8] file:text-black file:font-bold file:uppercase file:tracking-widest file:text-xs hover:file:bg-white cursor-pointer" />
                  <p className="text-xs text-[#8FA396] mt-1">Make sure your face and ID are clearly visible.</p>
                </div>
              )}
              {uploadErr && <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded px-4 py-2">{uploadErr}</p>}
              <button type="submit" disabled={uploading} className="w-full bg-[#E8DCC8] hover:bg-white text-black font-bold uppercase tracking-widest text-sm py-3 rounded disabled:opacity-40 transition">{uploading ? "Submitting…" : "Continue to Application Form"}</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
