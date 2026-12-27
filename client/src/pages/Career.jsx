import { useEffect, useState } from "react";

export default function Career() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [proceeded, setProceeded] = useState(false);

  const [waitEmail, setWaitEmail] = useState("");
  const [waitMsg, setWaitMsg] = useState("");

  const [form, setForm] = useState({
    firstName: "", middleName: "", lastName: "",
    roleApplyingFor: "",
    address: "", dateOfBirth: "", currentEmployment: "",
    phone: "", email: "",
    criminalRecord: "", criminalRecordExplanation: "",
    workPermissionUS: "", felonyConviction: "", felonyExplanation: "",
    startAvailability: "", confirmed: false,
  });
  const [idFront, setIdFront] = useState(null);
  const [idBack, setIdBack] = useState(null);
  const [selfie, setSelfie] = useState(null);
  const [err, setErr] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);

    const load = async () => {
      try {
        const res = await fetch("/api/career/settings");
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        if (!cancelled) {
          setSettings(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(true);
          setLoading(false);
        }
      }
    };

    load();
    return () => { cancelled = true; };
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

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

  const submitForm = async (e) => {
    e.preventDefault();
    setErr("");
    if (!form.confirmed) return setErr("Please confirm the information is true and complete.");
    if (!idFront || !idBack) return setErr("Please upload ID Front and ID Back.");
    if (settings.requireSelfie && !selfie) return setErr("Please upload the photo holding your ID.");

    setSubmitting(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
    fd.append("idFront", idFront);
    fd.append("idBack", idBack);
    if (selfie) fd.append("selfie", selfie);

    try {
      const res = await fetch("/api/career/apply", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Submission failed");
      setDone(true);
    } catch (e) { setErr(e.message); }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-32 pb-16 text-white">
        <div className="bg-[#163B30] border border-[#2A5544] rounded-lg shadow-xl p-8 text-center">
          <p className="text-[#8FA396]">Loading career information…</p>
        </div>
      </div>
    );
  }

  if (loadError || !settings) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-32 pb-16 text-white">
        <div className="bg-[#163B30] border border-[#2A5544] rounded-lg shadow-xl p-8 text-center">
          <p className="text-[#B9C7BC] mb-4">Could not load career information right now.</p>
          <button onClick={() => window.location.reload()}
            className="bg-[#E8DCC8] hover:bg-white text-black font-bold uppercase tracking-widest text-sm px-6 py-2 rounded">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const hasWriteups = Array.isArray(settings.writeups) && settings.writeups.length > 0;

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

          <button onClick={() => setProceeded(true)}
            className="w-full bg-[#E8DCC8] hover:bg-white text-black font-bold uppercase tracking-widest text-sm py-3 rounded transition">
            Proceed
          </button>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="max-w-2xl mx-auto px-4 pt-32 pb-16 text-white">
        <div className="bg-[#163B30] border border-[#2A5544] rounded-lg shadow-xl p-8 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#E8DCC8] text-black flex items-center justify-center text-3xl font-bold mb-6">✓</div>
          <h1 className="text-3xl font-serif mb-3">Application Submitted</h1>
          <p className="text-[#B9C7BC] mb-2">Thank you for applying to Propzento.</p>
          <p className="text-[#B9C7BC]">
            A confirmation email has been sent to <strong className="text-[#E8DCC8]">{form.email}</strong>.
            Please check your inbox (and spam folder) for updates.
          </p>
        </div>
      </div>
    );
  }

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
              Fill out the application form below. You will receive a confirmation email once submitted.
            </p>

            <form onSubmit={submitForm} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div><label className="block text-sm text-[#B9C7BC] mb-1">First Name *</label><input name="firstName" required value={form.firstName} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" /></div>
                <div><label className="block text-sm text-[#B9C7BC] mb-1">Middle Name</label><input name="middleName" value={form.middleName} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" /></div>
                <div><label className="block text-sm text-[#B9C7BC] mb-1">Last Name *</label><input name="lastName" required value={form.lastName} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" /></div>
              </div>

              <div>
                <label className="block text-sm text-[#B9C7BC] mb-1">Role applying for *</label>
                <input name="roleApplyingFor" required value={form.roleApplyingFor} onChange={onChange} placeholder="e.g. Remote Listing Agent – United States" className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" />
              </div>

              <div>
                <label className="block text-sm text-[#B9C7BC] mb-1">Address *</label>
                <input name="address" required value={form.address} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><label className="block text-sm text-[#B9C7BC] mb-1">Date of Birth *</label><input type="date" name="dateOfBirth" required value={form.dateOfBirth} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" /></div>
                <div><label className="block text-sm text-[#B9C7BC] mb-1">Current Employment *</label><input name="currentEmployment" required value={form.currentEmployment} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" /></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><label className="block text-sm text-[#B9C7BC] mb-1">Phone Number *</label><input name="phone" required value={form.phone} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" /></div>
                <div><label className="block text-sm text-[#B9C7BC] mb-1">Email *</label><input type="email" name="email" required value={form.email} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" /></div>
              </div>

              <div>
                <label className="block text-sm text-[#B9C7BC] mb-1">Any criminal record? *</label>
                <select name="criminalRecord" required value={form.criminalRecord} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white">
                  <option value="">Select one</option><option value="Yes">Yes</option><option value="No">No</option>
                </select>
                {form.criminalRecord === "Yes" && (
                  <textarea name="criminalRecordExplanation" value={form.criminalRecordExplanation} onChange={onChange} placeholder="If yes, please explain" rows={2} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 mt-2 text-white" />
                )}
              </div>

              <div>
                <label className="block text-sm text-[#B9C7BC] mb-1">Do you have permission to work in the US? *</label>
                <select name="workPermissionUS" required value={form.workPermissionUS} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white">
                  <option value="">Select one</option><option value="Yes">Yes</option><option value="No">No</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-[#B9C7BC] mb-1">Have you ever been convicted of a felony? *</label>
                <select name="felonyConviction" required value={form.felonyConviction} onChange={onChange} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white">
                  <option value="">Select one</option><option value="Yes">Yes</option><option value="No">No</option>
                </select>
                {form.felonyConviction === "Yes" && (
                  <textarea name="felonyExplanation" value={form.felonyExplanation} onChange={onChange} placeholder="If yes, please explain" rows={2} className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 mt-2 text-white" />
                )}
              </div>

              <div>
                <label className="block text-sm text-[#B9C7BC] mb-1">How soon can you start if selected? *</label>
                <input name="startAvailability" required value={form.startAvailability} onChange={onChange} placeholder="e.g. 2 weeks, immediately" className="w-full bg-[#1C4739] border border-[#2A5544] rounded px-3 py-2 text-white" />
              </div>

              <div className="border-t border-[#2A5544] pt-4 space-y-3">
                <p className="text-sm text-[#B9C7BC] uppercase tracking-widest">Government-issued ID *</p>
                <div>
                  <label className="block text-sm text-[#B9C7BC] mb-1">ID Front *</label>
                  <input type="file" accept="image/*" required onChange={(e) => setIdFront(e.target.files[0])} className="w-full text-sm text-[#D6DFD6] file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-[#E8DCC8] file:text-black file:font-bold file:uppercase file:tracking-widest file:text-xs hover:file:bg-white cursor-pointer" />
                </div>
                <div>
                  <label className="block text-sm text-[#B9C7BC] mb-1">ID Back *</label>
                  <input type="file" accept="image/*" required onChange={(e) => setIdBack(e.target.files[0])} className="w-full text-sm text-[#D6DFD6] file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-[#E8DCC8] file:text-black file:font-bold file:uppercase file:tracking-widest file:text-xs hover:file:bg-white cursor-pointer" />
                </div>
                {settings.requireSelfie && (
                  <div>
                    <label className="block text-sm text-[#B9C7BC] mb-1">Photo of you holding your ID *</label>
                    <input type="file" accept="image/*" required onChange={(e) => setSelfie(e.target.files[0])} className="w-full text-sm text-[#D6DFD6] file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-[#E8DCC8] file:text-black file:font-bold file:uppercase file:tracking-widest file:text-xs hover:file:bg-white cursor-pointer" />
                  </div>
                )}
              </div>

              <label className="flex items-start gap-3 bg-[#1C4739] border border-[#2A5544] rounded p-4 cursor-pointer">
                <input type="checkbox" checked={form.confirmed} onChange={(e) => setForm({ ...form, confirmed: e.target.checked })} className="mt-1 w-4 h-4 accent-[#E8DCC8]" />
                <span className="text-sm text-[#D6DFD6] leading-relaxed">
                  I confirm that the information I have provided is true and complete.
                  Your information is used only to respond to your inquiry, process your application, or manage your tenancy with Propzento. It is not sold.
                </span>
              </label>

              {err && <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded px-4 py-2">{err}</p>}

              <button type="submit" disabled={submitting} className="w-full bg-[#E8DCC8] hover:bg-white text-black font-bold uppercase tracking-widest text-sm py-3 rounded disabled:opacity-40 transition">
                {submitting ? "Submitting…" : "Submit Application"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
