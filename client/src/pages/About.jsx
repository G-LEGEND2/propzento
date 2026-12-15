export default function About() {
  return (
    <div className="min-h-screen bg-[#0A1F19] pt-32 pb-24 px-6 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#E8DCC8] text-xs tracking-[0.3em] uppercase mb-3 block">About Us</span>
          <h1 className="text-4xl md:text-6xl font-serif mb-4">About Propzento</h1>
          <p className="text-[#B9C7BC] text-lg font-light italic">Find Your Place. Discover Your Possibilities.</p>
        </div>

        <div className="space-y-6 text-[#B9C7BC] font-light leading-relaxed mb-16">
          <p>Welcome to <strong className="text-white">Propzento</strong>, your trusted destination for finding apartments and properties for rent and for sale.</p>
          <p>At Propzento, we believe finding the right property should be simple, convenient, and rewarding. Our goal is to connect people with properties that match their needs, preferences, lifestyles, and budgets, whether they are searching for a comfortable apartment to rent, a new home to buy, or a promising real estate investment.</p>
          <p>Through our platform, we make it easier for users to explore available properties, discover new opportunities, and connect with us to take the next step toward their property goals.</p>
          <p>We understand that every property search is different. That is why we are committed to providing a convenient browsing experience, clear property information, and customer-focused service to help make every decision easier.</p>
          <p>At Propzento, we are more than just a property listing platform. We aim to be a reliable partner in your property journey, helping you move closer to the place you want to call home.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 border-t border-[#2A5544]/60 pt-12 mb-16">
          <div>
            <h3 className="text-xl font-serif text-white mb-3">Our Mission</h3>
            <p className="text-[#B9C7BC] font-light leading-relaxed">To simplify the process of finding, renting, and buying properties by providing an accessible platform that connects people with suitable real estate opportunities.</p>
          </div>
          <div>
            <h3 className="text-xl font-serif text-white mb-3">Our Vision</h3>
            <p className="text-[#B9C7BC] font-light leading-relaxed">To become a recognized and trusted real estate brand, transforming how people discover properties and creating better experiences for renters, buyers, property owners, and investors.</p>
          </div>
        </div>

        <div className="border-t border-[#2A5544]/60 pt-12 mb-16">
          <h2 className="text-3xl font-serif mb-6 text-white">Our Core Values</h2>
          <ul className="grid md:grid-cols-2 gap-4 text-[#B9C7BC] font-light">
            <li className="flex items-start gap-3"><span className="w-2 h-2 mt-2 bg-[#E8DCC8] rounded-full shrink-0"></span><span><strong className="text-white">Trust:</strong> We believe in honest communication and reliable property information.</span></li>
            <li className="flex items-start gap-3"><span className="w-2 h-2 mt-2 bg-[#E8DCC8] rounded-full shrink-0"></span><span><strong className="text-white">Simplicity:</strong> We make discovering and exploring properties straightforward and convenient.</span></li>
            <li className="flex items-start gap-3"><span className="w-2 h-2 mt-2 bg-[#E8DCC8] rounded-full shrink-0"></span><span><strong className="text-white">Customer Satisfaction:</strong> We put our customers' needs and preferences at the heart of what we do.</span></li>
            <li className="flex items-start gap-3"><span className="w-2 h-2 mt-2 bg-[#E8DCC8] rounded-full shrink-0"></span><span><strong className="text-white">Transparency:</strong> We value clarity throughout the property search and transaction process.</span></li>
            <li className="flex items-start gap-3"><span className="w-2 h-2 mt-2 bg-[#E8DCC8] rounded-full shrink-0"></span><span><strong className="text-white">Opportunity:</strong> We help people discover properties that support their goals, lifestyles, and ambitions.</span></li>
          </ul>
        </div>

        <div className="border-t border-[#2A5544]/60 pt-12 mb-16 flex flex-col md:flex-row items-center gap-12">
          <img src="/ceo.jpg" alt="Pitts Leslie" className="w-64 h-80 object-cover grayscale hover:grayscale-0 transition duration-700 border border-[#2A5544]/60" onError={(e)=>e.target.style.display='none'} />
          <div>
            <h2 className="text-3xl font-serif mb-2 text-white">Pitts Leslie</h2>
            <p className="text-[#E8DCC8] text-xs tracking-widest uppercase mb-6">Chief Executive Officer</p>
            <p className="text-[#B9C7BC] font-light leading-relaxed">With a passion for real estate and a vision for seamless property discovery, Pitts Leslie leads Propzento in its mission to connect people with their perfect properties.</p>
          </div>
        </div>

        <div className="border-t border-[#2A5544]/60 pt-12 text-center">
          <h2 className="text-2xl font-serif mb-6 text-white">Contact Us</h2>
          <div className="space-y-3 text-sm tracking-widest uppercase text-[#B9C7BC]">
            <p><strong className="text-white">Company:</strong> Propzento</p>
            <p><strong className="text-white">CEO:</strong> Pitts Leslie</p>
            <p><strong className="text-white">Phone:</strong> <a href="tel:+18478615274" className="hover:text-[#E8DCC8] transition">847-861-5274</a></p>
            <p><strong className="text-white">Email:</strong> <a href="mailto:info@propzento.com" className="hover:text-[#E8DCC8] transition">info@propzento.com</a></p>
            <p><strong className="text-white">Address:</strong> 8151 W 183rd St, Tinley Park, IL 60487</p>
          </div>
        </div>
      </div>
    </div>
  );
}
