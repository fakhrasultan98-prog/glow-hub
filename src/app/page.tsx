"use client";

import React, { useState, useEffect, useRef } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

const CATEGORIES = ["All", "Makeup", "Skincare", "Haircare", "Fragrances", "Bath & Body", "Nail Products", "Serums & Treatment"];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const shopRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const savedProducts = localStorage.getItem('glowhub_products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      const initialProducts: Product[] = [
        { id: '1', name: 'Velvet Matte Lipstick', price: 25, category: 'Makeup', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=400' },
        { id: '2', name: 'Hydrating Glow Serum', price: 45, category: 'Skincare', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400' },
        { id: '3', name: 'Silk Repair Mask', price: 35, category: 'Haircare', image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=400' },
        { id: '4', name: 'Midnight Jasmine Oud', price: 85, category: 'Fragrances', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=400' },
        { id: '5', name: 'Eucalyptus Body Scrub', price: 22, category: 'Bath & Body', image: 'https://images.unsplash.com/photo-1552046122-03184de85e08?q=80&w=400' },
        { id: '6', name: 'Gel Finish Polish', price: 12, category: 'Nail Products', image: 'https://images.unsplash.com/photo-1630330264629-0143a60b940e?q=80&w=400' },
        { id: '7', name: 'Retinol Night Treatment', price: 55, category: 'Serums & Treatment', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=400' },
      ];
      setProducts(initialProducts);
      localStorage.setItem('glowhub_products', JSON.stringify(initialProducts));
    }
    const savedCart = localStorage.getItem('glowhub_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('glowhub_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart((prev: CartItem[]) => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev: CartItem[]) => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const filteredProducts = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-900 scroll-smooth selection:bg-pink-100">
      
      {/* Navbar with subtle glassmorphism */}
      <nav className="fixed top-0 w-full bg-white/60 backdrop-blur-2xl z-[100] border-b border-pink-50/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-3xl font-black tracking-tighter cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">GLOWHUB.</span>
          </div>
          <div className="hidden md:flex space-x-12 font-bold text-[11px] uppercase tracking-[0.2em] text-slate-500">
            <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-pink-600 transition-colors">Home</button>
            <button onClick={() => scrollTo(aboutRef)} className="hover:text-pink-600 transition-colors">About</button>
            <button onClick={() => scrollTo(servicesRef)} className="hover:text-pink-600 transition-colors">Services</button>
            <a href="/admin" className="hover:text-pink-600 transition-colors">Admin</a>
          </div>
          <button onClick={() => setIsCartOpen(true)} className="relative p-3 bg-white shadow-sm border border-pink-50 rounded-2xl hover:shadow-md transition-all active:scale-95">
            <span className="text-xl">👜</span>
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full font-bold ring-2 ring-white">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Modern Hero Section with Floating Elements */}
      <section className="pt-28 pb-12 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto rounded-[3.5rem] bg-slate-900 overflow-hidden relative min-h-[700px] flex items-center justify-center shadow-3xl">
          
          {/* Animated Background Layers */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-transparent to-indigo-500/20 z-10"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          
          {/* Floating Decorative Elements */}
          <div className="absolute top-20 right-[10%] w-64 h-64 bg-pink-400 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 left-[10%] w-72 h-72 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-bounce-slow"></div>

          <div className="relative z-20 text-center text-white px-8 max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/20 text-[10px] font-bold uppercase tracking-[0.3em] mb-8 animate-fade-in">
              <span className="w-2 h-2 bg-pink-500 rounded-full animate-ping"></span> New Season 2026
            </div>
            <h1 className="text-6xl md:text-9xl font-black mb-8 leading-[0.9] tracking-tighter">
              BEYOND <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-indigo-200">RADIANCE.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              Experience the fusion of science and luxury. Our 2026 collection features biotechnological formulas for a glow that lasts.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button 
                onClick={() => scrollTo(shopRef)}
                className="bg-white text-black px-12 py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-pink-500 hover:text-white transition-all duration-500 shadow-xl hover:-translate-y-2"
              >
                Start Shopping
              </button>
              <button className="bg-white/5 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-white/10 transition-all">
                Lookbook
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values / Services */}
      <div ref={servicesRef} className="max-w-7xl mx-auto px-6 py-32 scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {[
            {label: "Free Shipping", icon: "📦", desc: "On all orders above $150"},
            {label: "Dermatological", icon: "🔬", desc: "Clinically tested formulas"},
            {label: "Vegan Friendly", icon: "🌱", desc: "100% plant-based ingredients"},
            {label: "Luxury Packaging", icon: "🎁", desc: "Eco-friendly premium box"}
          ].map((val, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start group">
              <span className="text-4xl mb-4 group-hover:scale-110 transition-transform">{val.icon}</span>
              <h3 className="text-sm font-black uppercase tracking-tighter mb-2">{val.label}</h3>
              <p className="text-gray-400 text-xs font-medium">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Shop Experience */}
      <div ref={shopRef} className="max-w-7xl mx-auto px-6 pb-32 scroll-mt-24">
        <div className="flex flex-col items-center text-center mb-20">
          <h2 className="text-5xl font-black tracking-tighter mb-6">Curated For You</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                  activeCategory === cat ? 'bg-black text-white border-black shadow-2xl' : 'bg-white text-gray-400 border-gray-100 hover:border-pink-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {filteredProducts.map(product => (
            <div key={product.id} className="group cursor-pointer">
              <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden bg-white mb-6 relative shadow-lg group-hover:shadow-2xl transition-all duration-500">
                <img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={product.name}/>
                
                {/* Product Hover Actions */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-white p-4 rounded-full shadow-xl hover:bg-pink-600 hover:text-white transition-all transform translate-y-8 group-hover:translate-y-0 duration-300"
                  >
                    👜
                  </button>
                  <button className="bg-white p-4 rounded-full shadow-xl hover:bg-black hover:text-white transition-all transform translate-y-8 group-hover:translate-y-0 duration-500">
                    👁️
                  </button>
                </div>
                
                <div className="absolute top-5 left-5">
                  <span className="bg-white/80 backdrop-blur px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="px-2">
                <h3 className="text-lg font-bold mb-1 group-hover:text-pink-600 transition-colors">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-gray-400 font-bold text-sm tracking-widest">${product.price}.00</p>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(s => <span key={s} className="text-[10px] text-amber-400">★</span>)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modern Newsletter Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-pink-100 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter">Join the Inner Circle.</h2>
            <p className="text-gray-600 font-medium mb-10">Subscribe to receive exclusive early access to drops and 15% off your first order.</p>
            <div className="flex flex-col md:flex-row gap-4">
              <input type="email" placeholder="Email Address" className="flex-1 px-8 py-5 rounded-2xl outline-none focus:ring-2 ring-pink-500 font-medium"/>
              <button className="bg-black text-white px-12 py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-pink-600 transition-all shadow-xl">Join Now</button>
            </div>
          </div>
          {/* Subtle decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        </div>
      </section>

      {/* About Section - Redesigned */}
      <div ref={aboutRef} className="max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center scroll-mt-24">
        <div className="relative">
           <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-50 rounded-full -z-10 animate-bounce-slow"></div>
           <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXlnGx6g9ofS7Adh0tVB_Iwc4qqFyPTxcyNg&s" className="rounded-[4rem] shadow-3xl grayscale hover:grayscale-0 transition-all duration-1000" alt="About"/>
           <div className="absolute bottom-10 right-10 bg-white p-8 rounded-3xl shadow-2xl max-w-[200px] border border-pink-50">
             <p className="text-4xl font-black mb-2 text-pink-600">98%</p>
             <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">Natural Ingredients Used</p>
           </div>
        </div>
        <div>
          <span className="text-pink-600 font-black tracking-[0.3em] uppercase text-[10px] mb-6 block">Our Philosophy</span>
          <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tighter leading-[1.1]">Sustainable Luxury <br/>For Every Soul.</h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-10 font-medium italic">
            "Beauty shouldn't be a trade-off between health and luxury. We've spent 2 years perfecting a formula that is both 100% organic and incredibly effective."
          </p>
          <div className="space-y-6">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">01</div>
              <p className="font-bold text-sm uppercase tracking-widest">Ethically Sourced</p>
            </div>
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">02</div>
              <p className="font-bold text-sm uppercase tracking-widest">Carbon Neutral Shipping</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-32 pb-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-4xl font-black mb-8 tracking-tighter">GLOWHUB.</h3>
            <div className="flex gap-6">
              {['Instagram', 'Twitter', 'TikTok'].map(s => (
                <a key={s} href="#" className="text-xs font-black uppercase tracking-widest hover:text-pink-600 transition-colors">{s}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-black uppercase text-[10px] tracking-[0.3em] mb-8 text-gray-400">Navigation</h4>
            <div className="space-y-4 text-sm font-bold">
              <p className="hover:text-pink-600 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>The Collection</p>
              <p className="hover:text-pink-600 cursor-pointer" onClick={() => scrollTo(aboutRef)}>Our Story</p>
              <p className="hover:text-pink-600 cursor-pointer" onClick={() => scrollTo(servicesRef)}>Membership</p>
            </div>
          </div>
          <div>
            <h4 className="font-black uppercase text-[10px] tracking-[0.3em] mb-8 text-gray-400">Customer Care</h4>
            <div className="space-y-4 text-sm font-bold">
              <p>Tracking</p>
              <p>Returns</p>
              <p>FAQs</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto text-center border-t pt-12">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300">© 2026 Glowhub International — All Rights Reserved.</p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[200] flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-3xl flex flex-col animate-slide-left">
            <div className="p-10 border-b flex justify-between items-center bg-gray-50/50">
              <h2 className="text-2xl font-black tracking-tighter uppercase">Your Bag</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-3xl hover:scale-125 transition-transform">&times;</button>
            </div>
            <div className="flex-1 overflow-y-auto p-10 space-y-10">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-20">
                  <span className="text-6xl mb-4">👜</span>
                  <p className="font-black uppercase tracking-widest text-xs">Empty</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-6 items-center group">
                    <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-md">
                      <img src={item.image} className="w-full h-full object-cover" alt=""/>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-sm uppercase mb-1">{item.name}</h4>
                      <p className="text-pink-600 font-bold text-xs">${item.price}</p>
                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center bg-gray-50 rounded-full px-2 py-1 border border-gray-100">
                          <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 rounded-full hover:bg-white transition flex items-center justify-center text-xs">-</button>
                          <span className="w-8 text-center font-bold text-xs">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 rounded-full hover:bg-white transition flex items-center justify-center text-xs">+</button>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => setCart(cart.filter(i => i.id !== item.id))} className="text-gray-300 hover:text-red-500 transition text-xs font-bold uppercase">X</button>
                  </div>
                ))
              )}
            </div>
            <div className="p-10 bg-white border-t space-y-6">
              <div className="flex justify-between text-xl font-black tracking-tighter">
                <span>Total</span>
                <span className="text-pink-600">${totalPrice.toFixed(2)}</span>
              </div>
              <button className="w-full bg-black text-white py-6 rounded-[2rem] font-black uppercase text-xs tracking-widest hover:bg-pink-600 transition shadow-2xl active:scale-95">
                Checkout Now
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-30px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 6s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        .shadow-3xl {
          box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3);
        }
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left {
          animation: slideLeft 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
}