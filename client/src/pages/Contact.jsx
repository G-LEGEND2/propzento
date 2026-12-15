export default function Contact() {
  return (
    <div className="min-h-screen bg-[#0A1F19] pt-32 pb-24 px-6 text-white flex items-center justify-center">
      <div className="max-w-2xl w-full border border-[#2A5544]/60 p-12 text-center bg-[#163B30]">
        <h1 className="text-4xl font-serif mb-8">Contact Propzento</h1>
        <div className="space-y-6 text-sm tracking-widest uppercase text-[#D6DFD6]">
          <p><a href="tel:+18478615274" className="hover:text-[#E8DCC8]">847-861-5274</a></p>
          <p><a href="mailto:info@propzento.com" className="hover:text-[#E8DCC8]">info@propzento.com</a></p>
          <div className="w-12 h-[1px] bg-[#E8DCC8] mx-auto my-6"></div>
          <p>8151 W 183rd St<br/>Tinley Park, IL 60487</p>
        </div>
      </div>
    </div>
  );
}
