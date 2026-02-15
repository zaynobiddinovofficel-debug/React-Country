import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CountryDetail from "./pages/CountryDetail";
import Navbar from "./components/Navbar";

export default function App() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");

  return (
    <>
      <Navbar setSearch={setSearch} setRegion={setRegion} />

      <Routes>
        <Route
          path="/"
          element={<Home search={search} region={region} />}
        />
        <Route path="/country/:code" element={<CountryDetail />} />
      </Routes>
    </>
  );
}
