export default function Contact() {
  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24 px-6 text-white flex items-center justify-center">
      <div className="max-w-2xl w-full border border-white/10 p-12 text-center bg-[#111]">
        <h1 className="text-4xl font-serif mb-8">Contact Propzento</h1>
        <div className="space-y-6 text-sm tracking-widest uppercase text-gray-300">
          <p><a href="tel:+18478615274" className="hover:text-[#E5E4E2]">847-861-5274</a></p>
          <p><a href="mailto:info@propzento.com" className="hover:text-[#E5E4E2]">info@propzento.com</a></p>
          <div className="w-12 h-[1px] bg-[#E5E4E2] mx-auto my-6"></div>
          <p>8151 W 183rd St<br/>Tinley Park, IL 60487</p>
        </div>
      </div>
    </div>
  );
}
