"use client"
import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"

export default function Admin() {
  const [login, setLogin] = useState(false)
  const [pass, setPass] = useState("")
  const [products, setProducts] = useState<any[]>([])
  const [uploading, setUploading] = useState(false)
  const [form, setForm] = useState({ name: "", price: "", oldPrice: "", image: "", category: "Popok" })

  const load = async () => {
    const { data } = await supabase.from("products").select("*").order("id")
    setProducts(data || [])
  }
  useEffect(() => { if (login) load() }, [login])

  const handleUpload = async (e: any) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const fileName = Date.now() + "-" + file.name.replaceAll(" ", "-")
    const { error } = await supabase.storage.from("product-images").upload(fileName, file)
    if (error) {
      alert("Gagal upload: " + error.message)
      setUploading(false)
      return
    }
    const { data } = supabase.storage.from("product-images").getPublicUrl(fileName)
    setForm({ ...form, image: data.publicUrl })
    setUploading(false)
  }

  const addProduct = async () => {
    if (!form.name || !form.price) return alert("Nama & harga wajib diisi!")
    await supabase.from("products").insert([{
      name: form.name,
      price: Number(form.price),
      oldPrice: Number(form.oldPrice) || null,
      image: form.image,
      category: form.category
    }])
    setForm({ name: "", price: "", oldPrice: "", image: "", category: "Popok" })
    load()
  }

  const deleteProduct = async (id: number) => {
    if (!confirm("Hapus produk ini?")) return
    await supabase.from("products").delete().eq("id", id)
    load()
  }

  if (!login) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-sm">
        <h1 className="text-xl font-bold mb-4">Login Admin 👑</h1>
        <input type="password" placeholder="Password admin"
          className="w-full border p-3 rounded-lg mb-3"
          value={pass} onChange={e => setPass(e.target.value)} />
        <button onClick={() => pass === "admin123" ? setLogin(true) : alert("Password salah!")}
          className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold">Masuk</button>
        <p className="text-xs text-gray-400 mt-2 text-center">Password sementara: admin123</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Raja Pampers 👑</h1>

      <div className="bg-white p-4 rounded-xl shadow mb-6 grid gap-2">
        <h2 className="font-bold">Tambah Produk Baru</h2>
        <input placeholder="Nama produk, cth: Pampers XXL" className="border p-2 rounded" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Harga, cth: 150000" type="number" className="border p-2 rounded" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Harga coret (boleh kosong)" type="number" className="border p-2 rounded" value={form.oldPrice} onChange={e => setForm({ ...form, oldPrice: e.target.value })} />

        <label className="border-2 border-dashed border-gray-300 p-4 rounded-lg text-center block cursor-pointer bg-gray-50">
          {uploading ? "⏳ Lagi Upload..." : "📸 Klik untuk Foto / Pilih dari Galeri"}
          <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleUpload} />
        </label>
        <p className="text-xs text-gray-400 text-center">Di HP bakal muncul pilihan Kamera / Galeri</p>

        {form.image && <img src={form.image} className="w-32 h-32 object-cover rounded mx-auto" />}
        <input placeholder="Atau paste link foto di sini" className="border p-2 rounded" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />

        <button onClick={addProduct} className="bg-green-600 text-white p-3 rounded-lg font-bold">+ Tambah Produk</button>
      </div>

      <div className="grid gap-3">
        {products.map(p => (
          <div key={p.id} className="bg-white p-3 rounded-xl shadow flex gap-3 items-center">
            {p.image ? <img src={p.image} className="w-16 h-16 object-cover rounded" /> : <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-2xl">📦</div>}
            <div className="flex-1">
              <p className="font-bold">{p.name}</p>
              <p className="text-sm">Rp {p.price?.toLocaleString("id-ID")}</p>
            </div>
            <button onClick={() => deleteProduct(p.id)} className="bg-red-500 text-white px-3 py-2 rounded">Hapus</button>
          </div>
        ))}
      </div>
    </div>
  )
}