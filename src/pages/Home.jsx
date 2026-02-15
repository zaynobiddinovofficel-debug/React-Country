import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CountryCard from "../components/CountryCard";
import Pagination from "../components/Pagination";

export default function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");
  const [page, setPage] = useState(1);
  const limit = 12;

  useEffect(() => {
   fetch("https://restcountries.com/v3.1/all")
      .then(res => res.json())
      .then(data => setCountries(data));
  }, []);

  const filtered = countries.filter(c => 
    c.name.common.toLowerCase().includes(search.toLowerCase()) &&
    (region === "All" || c.region === region)
  );

  const totalPages = Math.ceil(filtered.length / limit);
  const current = filtered.slice((page - 1) * limit, page * limit);

  return (
    <>
      <Navbar setSearch={setSearch} setRegion={setRegion} />
      <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        {current.map(c => <CountryCard key={c.cca3} country={c} />)}
      </div>
      <div className="flex justify-center pb-10">
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </>
  );
}