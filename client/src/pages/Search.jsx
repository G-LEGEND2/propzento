import { useEffect, useState } from "react";
import ListingItem from "../components/ListingItem.jsx";

export default function Search() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    searchTerm: "",
    type: "all",
    status: "",
    sort: "listedAt",
    order: "desc",
  });

  const fetchListings = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.searchTerm) params.set("searchTerm", filters.searchTerm);
    if (filters.type !== "all") params.set("type", filters.type);
    if (filters.status) params.set("status", filters.status);
    params.set("sort", filters.sort);
    params.set("order", filters.order);
    params.set("limit", 50);

    try {
      const res = await fetch(`/api/listing/get?${params.toString()}`);
      const data = await res.json();
      setListings(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const onChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const inputClass = "w-full bg-[#1C4739] text-white border border-[#2A5544] rounded px-3 py-3 focus:outline-none focus:border-[#E8DCC8]";
  const labelClass = "block text-xs tracking-widest uppercase text-[#B9C7BC] mb-2";

  return (
    <div className="min-h-screen bg-[#0A1F19] pt-32 pb-24 px-6 text-white">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-serif mb-8 text-white">Explore Properties</h1>

        <form
          onSubmit={(e) => { e.preventDefault(); fetchListings(); }}
          className="bg-[#163B30] border border-[#2A5544] rounded-lg p-6 grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="md:col-span-3">
            <label className={labelClass}>Search</label>
            <input type="text" name="searchTerm" placeholder="Title, location, or keyword" value={filters.searchTerm} onChange={onChange} className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>Property Type</label>
            <select name="type" value={filters.type} onChange={onChange} className={inputClass}>
              <option value="all">All Types</option>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Status</label>
            <select name="status" value={filters.status} onChange={onChange} className={inputClass}>
              <option value="">Any Status</option>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
              <option value="rented">Rented</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Sort By</label>
            <select name="sort" value={filters.sort} onChange={onChange} className={inputClass}>
              <option value="listedAt">Date Listed</option>
              <option value="price">Price</option>
              <option value="title">Title</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <button type="submit" className="w-full bg-[#E8DCC8] text-black font-semibold tracking-widest uppercase py-4 rounded hover:bg-white transition">
              {loading ? "Searching..." : "Search Properties"}
            </button>
          </div>
        </form>

        {loading ? (
          <p className="text-[#8FA396]">Loading…</p>
        ) : listings.length === 0 ? (
          <p className="text-[#8FA396]">No listings match your search.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {listings.map((l) => (
              <ListingItem key={l._id} listing={l} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
