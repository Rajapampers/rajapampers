"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState(0);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("products").select("*");
      if (data) setProducts(data);
    }
    load();
  }, []);

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    const waOrder = (name: string) => {
    const text = encodeURIComponent(`Halo Raja Pampers! Saya mau pesan ${name}. Masih ready?`);
    window.open(`https://wa.me/6285878760625?text=${text}`, "_blank");
  };
  return (
    <div className="min-h-screen bg-[#FFF8F0] font-sans">
      <header className="sticky top-0 z-10 bg-white shadow-sm px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-3xl">👑</span>
          <div>
            <h1 className="font-black text-xl leading-none text-pink-600">RAJA PAMPERS</h1>
            <p className="text-[11px] text-gray-500">Grosir & Ecer - 100% Original</p>
          </div>
        </div>
        <button className="bg-pink-600 text-white px-4 py-2 rounded-full text-sm font-bold">🛒 Keranjang ({cart})</button>
      </header>
      <div className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-6 py-8 mx-4 mt-4 rounded-3xl">
        <p className="bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-bold">🔥 PROMO HARI INI - DISKON S/D 30%</p>
        <h2 className="text-3xl font-black mt-3 leading-tight">Pampers Original,<br/>Harga Grosir!</h2>
        <p className="text-white/90 text-sm mt-2">Gratis ongkir Jakarta untuk belanja &gt; Rp 150rb. Bisa COD!</p>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari pampers... contoh: Merries S" className="w-full mt-4 p-3 rounded-full text-gray-800 text-sm outline-none" />
      </div>
      <div className="flex gap-2 px-4 mt-5 overflow-x-auto pb-1">
        {["Semua", "Merries", "Pampers", "Sweety", "MamyPoko"].map((c) => (
          <button key={c} onClick={() => setSearch(c === "Semua" ? "" : c)} className="bg-white border px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap">{c}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 px-4 mt-4 pb-10">
        {filtered.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl p-3 shadow-sm">
{p.image ? <img src={p.image} alt={p.name} className="w-full h-48 object-contain mb-4 bg-white rounded-2xl p-4" /> : <div className="flex items-center justify-center text-5xl">{p.emoji}</div>}            <span className="inline-block bg-yellow-100 text-yellow-700 text-[10px] font-bold px-2 py-1 rounded-full mt-3">{p.tag}</span>
            <h3 className="font-bold text-sm mt-1 leading-tight">{p.name}</h3>
{p.oldPrice ? <p className="text-gray-400 text-xs line-through">Rp {p.oldPrice.toLocaleString("id-ID")}</p> : null}   
         <p className="text-pink-600 font-black">Rp {p.price.toLocaleString("id-ID")}</p>
            <button onClick={() => { setCart(cart + 1); waOrder(p.name); }} className="w-full bg-green-500 text-white py-2 rounded-full text-xs font-bold mt-2">Pesan via WA</button>
            <button onClick={() => setCart(cart + 1)} className="w-full border border-pink-200 text-pink-600 py-2 rounded-full text-xs font-bold mt-1">+ Keranjang</button>
          </div>
        ))}
      </div>
      <p className="text-center text-gray-400 text-xs pb-8">© 2026 Raja Pampers Pro - Jakarta</p>
    </div>
  );
}