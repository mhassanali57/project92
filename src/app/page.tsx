"use client";
import { useState } from "react";

/* ---------- SVG Placeholder for Products ---------- */
function ProductIcon({ color }: { color: string }) {
  return (
    <div className="flex justify-center mb-4">
      <svg width="80" height="80" viewBox="0 0 80 80">
        <rect x="10" y="10" width="60" height="60" rx="15" fill={color} />
      </svg>
    </div>
  );
}

export default function Home() {
  const [sent, setSent] = useState(false);

  return (
    <main className="relative min-h-screen text-white overflow-hidden bg-linear-to-b from-gray-900 via-gray-800 to-black">

      {/* ========= NAVBAR ========= */}
      <nav className="flex justify-between items-center px-8 py-4 sticky top-0 z-50 bg-black/70 backdrop-blur-md border-b border-gray-700">
        <h1 className="text-2xl font-bold text-indigo-400">LuxyStore</h1>
        <div className="hidden md:flex space-x-6">
          <a href="#home" className="hover:text-indigo-400">Home</a>
          <a href="#products" className="hover:text-indigo-400">Products</a>
          <a href="#about" className="hover:text-indigo-400">About</a>
          <a href="#contact" className="hover:text-indigo-400">Contact</a>
        </div>
      </nav>

      {/* ========= HERO ========= */}
      <section id="home" className="text-center py-28 px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
          Discover Premium Products
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
          Elegant, modern, and high-quality products curated for your lifestyle.
          Browse our collection and experience luxury.
        </p>
        <a
          href="#products"
          className="bg-indigo-400 hover:bg-indigo-500 text-black px-10 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition"
        >
          Explore Now
        </a>
      </section>

      {/* ========= PRODUCTS ========= */}
      <section id="products" className="px-8 py-24">
        <h2 className="text-4xl font-bold text-center text-indigo-400 mb-16">
          Our Products
        </h2>

        <div className="grid md:grid-cols-3 gap-12">

          {[
            { name: "FOOG", price: "$120", color: "#6366f1" },
            { name: "FOOG", price: "$150", color: "#f472b6" },
            { name: "FOOG", price: "$180", color: "#facc15" },
          ].map((p, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:scale-105 transition shadow-xl">
              <ProductIcon color={p.color}/>
              <h3 className="text-2xl font-semibold">{p.name}</h3>
              <p className="text-gray-300 mt-2">High-quality premium product</p>
              <p className="text-indigo-400 font-bold mt-4">{p.price}</p>
              <button className="mt-6 w-full bg-indigo-400 hover:bg-indigo-500 text-black py-3 rounded-lg font-semibold hover:scale-105 transition">
                Buy Now
              </button>
            </div>
          ))}

        </div>
      </section>

      {/* ========= ABOUT ========= */}
      <section id="about" className="px-8 py-24 text-center bg-gray-900/50 backdrop-blur-md rounded-2xl mx-8 my-12">
        <h2 className="text-4xl font-bold mb-6 text-indigo-400">About Us</h2>
        <p className="max-w-3xl mx-auto text-gray-300 leading-8">
          LuxyStore is dedicated to providing premium lifestyle products with a modern, elegant touch.
          We combine style, quality, and innovation to give our customers an unmatched shopping experience.
        </p>
      </section>

      {/* ========= CONTACT ========= */}
      <section id="contact" className="px-8 py-24">
        <h2 className="text-4xl font-bold text-center mb-12 text-indigo-400">Contact Us</h2>
        <div className="max-w-xl mx-auto bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10">
          <input type="text" placeholder="Your Name" className="w-full p-3 mb-4 bg-black/50 rounded border border-white/10"/>
          <input type="email" placeholder="Your Email" className="w-full p-3 mb-4 bg-black/50 rounded border border-white/10"/>
          <textarea placeholder="Your Message" rows={4} className="w-full p-3 mb-4 bg-black/50 rounded border border-white/10"></textarea>
          <button
            onClick={() => setSent(true)}
            className="w-full bg-indigo-400 hover:bg-indigo-500 text-black py-3 rounded font-semibold"
          >
            Send Message
          </button>
          {sent && <p className="text-green-400 text-center mt-4">Message Sent ✔</p>}
        </div>
      </section>

      {/* ========= FOOTER ========= */}
      <footer className="text-center py-6 border-t border-white/10">
        <p className="text-gray-400">© 2026 LuxyStore — Modern Lifestyle Products</p>
      </footer>

      {/* ========= GLOBAL STYLES ========= */}
      <style jsx global>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

    </main>
  );
}