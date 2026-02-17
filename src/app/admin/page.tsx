"use client";

import React, { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

const CATEGORIES = ["Makeup", "Skincare", "Haircare", "Fragrances", "Bath & Body", "Nail Products", "Serums & Treatment"];

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Makeup");
  const [image, setImage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem('glowhub_products');
    if (saved) setProducts(JSON.parse(saved));
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "glow123") setIsLoggedIn(true);
    else alert("Incorrect login details!");
  };

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newProd = { id: Date.now().toString(), name, price: Number(price), category, image: image || 'https://via.placeholder.com/400' };
    const updated = [...products, newProd];
    setProducts(updated);
    localStorage.setItem('glowhub_products', JSON.stringify(updated));
    setName(""); setPrice(""); setImage("");
    alert("New Product Added!");
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md">
          <h1 className="text-3xl font-black mb-2 text-center">Admin Access</h1>
          <p className="text-center text-gray-400 mb-8 text-sm uppercase tracking-widest font-bold">Secure Portal</p>
          <form onSubmit={handleLogin} className="space-y-5">
            <input type="text" placeholder="Username" className="w-full p-4 bg-gray-50 border-0 rounded-2xl outline-pink-500 font-medium" value={username} onChange={e => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" className="w-full p-4 bg-gray-50 border-0 rounded-2xl outline-pink-500 font-medium" value={password} onChange={e => setPassword(e.target.value)} />
            <button className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase hover:bg-pink-600 transition shadow-lg">Login Now</button>
          </form>
          <div className="mt-6 text-center text-xs text-gray-400 uppercase tracking-tighter">Default: admin / glow123</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] p-6 md:p-16">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-16 gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight">Dashboard.</h1>
            <p className="text-gray-400 font-medium">Manage your GlowHub inventory</p>
          </div>
          <div className="flex gap-4">
            <a href="/" className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition">View Site</a>
            <button onClick={() => setIsLoggedIn(false)} className="px-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition">Logout</button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm sticky top-10">
              <h2 className="text-xl font-black mb-6">Create Product</h2>
              <form onSubmit={addProduct} className="space-y-4">
                <div className="space-y-1">
                   <label className="text-xs font-bold uppercase text-gray-400 ml-1">Product Name</label>
                   <input required placeholder="E.g. Rose Water" className="w-full p-4 bg-gray-50 rounded-xl focus:ring-2 ring-pink-500 outline-none" value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold uppercase text-gray-400 ml-1">Price ($)</label>
                   <input required type="number" placeholder="25" className="w-full p-4 bg-gray-50 rounded-xl focus:ring-2 ring-pink-500 outline-none" value={price} onChange={e => setPrice(e.target.value)} />
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold uppercase text-gray-400 ml-1">Category</label>
                   <select className="w-full p-4 bg-gray-50 rounded-xl outline-none" value={category} onChange={e => setCategory(e.target.value)}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                   </select>
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold uppercase text-gray-400 ml-1">Image Link (Unsplash)</label>
                   <input placeholder="https://..." className="w-full p-4 bg-gray-50 rounded-xl outline-none" value={image} onChange={e => setImage(e.target.value)} />
                </div>
                <button className="w-full bg-pink-600 text-white py-4 rounded-xl font-black uppercase hover:bg-black transition shadow-xl mt-4">Add to Catalog</button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
             <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
                <div className="p-6 border-b bg-gray-50/50 flex justify-between items-center">
                    <h3 className="font-black uppercase tracking-widest text-sm">Product Inventory</h3>
                    <span className="text-xs font-bold bg-pink-100 text-pink-600 px-3 py-1 rounded-full">{products.length} Items</span>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left border-collapse">
                      <thead className="text-xs font-bold uppercase text-gray-400 border-b">
                         <tr>
                            <th className="p-6">Product</th>
                            <th className="p-6">Category</th>
                            <th className="p-6">Price</th>
                            <th className="p-6 text-right">Actions</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                         {products.map(p => (
                            <tr key={p.id} className="hover:bg-gray-50 transition-colors group">
                               <td className="p-6">
                                  <div className="flex items-center gap-4">
                                     <img src={p.image} className="w-12 h-12 rounded-xl object-cover shadow-sm group-hover:scale-110 transition" alt=""/>
                                     <span className="font-bold">{p.name}</span>
                                  </div>
                               </td>
                               <td className="p-6"><span className="text-xs font-bold bg-gray-100 px-3 py-1 rounded-lg uppercase">{p.category}</span></td>
                               <td className="p-6 font-black text-pink-600">${p.price}</td>
                               <td className="p-6 text-right">
                                  <button onClick={() => {
                                     const updated = products.filter(x => x.id !== p.id);
                                     setProducts(updated);
                                     localStorage.setItem('glowhub_products', JSON.stringify(updated));
                                  }} className="text-red-400 hover:text-red-600 font-bold text-sm uppercase tracking-tighter">Delete</button>
                               </td>
                            </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}