'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Product {
  _id: string;
  name: string;
  price: number;
  description?: string;
  colors?: string[];
  imageUrl?: string;
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const colorMap: { [key: string]: string } = {
    red: '#FF0000',
    blue: '#0000FF',
    green: '#00FF00',
    yellow: '#FFFF00',
    orange: '#FFA500',
    purple: '#800080',
    pink: '#FFC0CB',
    black: '#000000',
    white: '#FFFFFF',
    gray: '#808080',
    brown: '#A52A2A',
    cyan: '#00FFFF',
    magenta: '#FF00FF',
};


  const API_URL = 'http://localhost:3000/products';

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setProducts(data);
  };

  const allColors = Array.from(
    new Set(products.flatMap(p => p.colors || []))
  );

  let filteredProducts = products.filter(p => {
    const matchName = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchColor = selectedColor
      ? p.colors?.includes(selectedColor)
      : true;

    return matchName && matchColor;
  });

  if (sort === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  }
  if (sort === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }
  if (sort === 'name') {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-pink-50 to-blue-100 p-4 sm:p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 text-7xl opacity-10 animate-bounce" style={{ animationDuration: '3s' }}>🐾</div>
      <div className="absolute top-40 right-20 text-6xl opacity-10 animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.5s' }}>🐕</div>
      <div className="absolute bottom-20 left-32 text-7xl opacity-10 animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>🐈</div>
      <div className="absolute bottom-40 right-40 text-6xl opacity-10 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1.5s' }}>🦜</div>
      <div className="absolute top-1/2 left-20 text-5xl opacity-10 animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '2s' }}>🐰</div>
      <div className="absolute top-1/3 right-10 text-6xl opacity-10 animate-bounce" style={{ animationDuration: '3.8s', animationDelay: '0.8s' }}>🐹</div>
      <div className="absolute bottom-10 left-1/2 text-5xl opacity-10 animate-bounce" style={{ animationDuration: '4.2s', animationDelay: '1.2s' }}>🐠</div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8 space-y-3 animate-fadeIn">
          <div className="flex justify-center gap-4 text-5xl mb-3">
            <span className="animate-wiggle" style={{ animationDelay: '0s' }}>🐾</span>
            <span className="animate-wiggle" style={{ animationDelay: '0.2s' }}>🏠</span>
            <span className="animate-wiggle" style={{ animationDelay: '0.4s' }}>🐾</span>
          </div>
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500">
            ร้านสัตว์เลี้ยงน่ารัก
          </h1>
          <p className="text-gray-600 font-bold text-lg">ค้นหาเพื่อนตัวน้อยของคุณ 🐕🐈🐰</p>
        </div>

        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-white/80 backdrop-blur-sm p-5 rounded-3xl shadow-xl border-4 border-orange-200 text-black">
          <input
            type="text"
            placeholder="🔍 ค้นหาสัตว์น้อย..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 p-4 rounded-2xl font-semibold border-3 border-orange-200 focus:border-pink-400 focus:ring-4 focus:ring-pink-200 transition-all outline-none bg-orange-50/50 text-black"
          />

          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="p-4 rounded-2xl font-semibold border-3 border-orange-200 focus:border-pink-400 focus:ring-4 focus:ring-pink-200 transition-all outline-none bg-orange-50/50 cursor-pointer"
          >
            <option value="">🔃 เรียงลำดับ</option>
            <option value="price-asc">💰 ราคาถูกที่สุด</option>
            <option value="price-desc">💰 ราคาแพงที่สุด</option>
            <option value="name">🔤 ชื่อ ก-ข</option>
          </select>

          <Link href="/products/create">
            <button className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 text-white px-6 py-4 rounded-2xl font-black shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 whitespace-nowrap">
              <span className="text-xl">➕</span>
              เพิ่มสัตว์น้อย
            </button>
          </Link>
        </div>

        {/* Color Filter */}
        {allColors.length > 0 && (
          <div className="bg-gradient-to-r from-orange-50 to-pink-50 p-5 rounded-3xl shadow-lg mb-6 border-3 border-orange-200">
            <div className="flex gap-3 flex-wrap items-center">
              <span className="font-black text-gray-700 flex items-center gap-2 text-lg">
                <span className="text-2xl">🎨</span>
                เลือกสี:
              </span>

              {allColors.map(color => (
                <button
                  key={color}
                  onClick={() =>
                    setSelectedColor(
                      selectedColor === color ? null : color
                    )
                  }
                  className={`w-10 h-10 rounded-full border-4 border-white shadow-md transition-all duration-200
                    ${
                      selectedColor === color
                        ? 'ring-4 ring-pink-400 scale-125'
                        : 'hover:scale-110'
                    }`}
                 style={{ backgroundColor: colorMap[color] || color }}
                  title={color}
                />
              ))}

              {selectedColor && (
                <button
                  onClick={() => setSelectedColor(null)}
                  className="text-sm bg-gradient-to-r from-pink-400 to-purple-400 text-white px-4 py-2 rounded-full font-bold shadow-md hover:shadow-lg hover:scale-105 transition-all"
                >
                  ❌ ล้างสี
                </button>
              )}
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p, index) => (
            <div
              key={p._id}
              className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-4 border-orange-200 hover:scale-105 group animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* รูปสินค้า */}
              {p.imageUrl ? (
                <div className="relative overflow-hidden">
                  <img
                    src={`http://localhost:3000/uploads/${p.imageUrl}`}
                    alt={p.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-pink-600 shadow-lg">
                    💰 {p.price} ฿
                  </div>
                </div>
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-orange-100 to-pink-100 flex flex-col items-center justify-center text-gray-400">
                  <span className="text-5xl mb-2">🐾</span>
                  <span className="font-semibold">ไม่มีรูปภาพ</span>
                </div>
              )}

              {/* เนื้อหา */}
              <div className="p-5 space-y-3">
                <h2 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-pink-600 flex items-center gap-2">
                  <span className="text-2xl">🐾</span>
                  {p.name}
                </h2>

                <p className="text-gray-600 text-sm font-medium line-clamp-2">
                  {p.description || '🌟 สัตว์น้อยน่ารักรอเจ้าของใหม่'}
                </p>

                {/* สีสินค้า */}
                {p.colors && p.colors.length > 0 && (
                  <div className="flex gap-2 items-center flex-wrap">
                    <span className="text-sm font-bold text-gray-600">🎨</span>
                    {p.colors.map(color => (
                      <div
                        key={color}
                        className="w-6 h-6 rounded-full border-3 border-white shadow-md"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                )}

                {/* ปุ่มแก้ไข / ลบ */}
                <div className="flex gap-2 pt-3 border-t-2 border-dashed border-orange-200">
                  <Link
                    href={`/products/${p._id}`}
                    className="flex-1 bg-gradient-to-r from-blue-400 to-cyan-400 text-white text-center py-2.5 rounded-xl font-bold shadow-md hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2"
                  >
                    <span>✏️</span>
                    แก้ไข
                  </Link>

                  <button
                    onClick={async () => {
                      if (
                        !confirm(`ต้องการส่งต่อ "${p.name}" ไปบ้านใหม่ใช่หรือไม่? 🏡`)
                      )
                        return;

                      await fetch(`${API_URL}/${p._id}`, {
                        method: 'DELETE',
                      });

                      fetchProducts();
                    }}
                    className="flex-1 bg-gradient-to-r from-red-400 to-pink-400 text-white text-center py-2.5 rounded-xl font-bold shadow-md hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2"
                  >
                    <span>🏡</span>
                    ส่งต่อ
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ไม่พบสินค้า */}
        {filteredProducts.length === 0 && (
          <div className="text-center mt-20 space-y-4 animate-fadeIn">
            <div className="text-8xl">😢</div>
            <p className="text-2xl font-bold text-gray-600">
              ไม่พบสัตว์น้อยที่คุณต้องการ
            </p>
            <p className="text-gray-500 font-medium">
              ลองค้นหาด้วยคำอื่นหรือเพิ่มสัตว์ใหม่กันเถอะ!
            </p>
          </div>
        )}

        {/* Footer */}
        {filteredProducts.length > 0 && (
          <div className="text-center mt-12 pb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 inline-block border-4 border-orange-200 shadow-xl">
              <p className="text-gray-600 font-bold flex items-center gap-3 text-lg">
                <span className="text-2xl">🐕</span>
                พบทั้งหมด {filteredProducts.length} ตัวน้อย
                <span className="text-2xl">🐈</span>
              </p>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes wiggle {
          0%, 100% {
            transform: rotate(-5deg);
          }
          50% {
            transform: rotate(5deg);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out backwards;
        }

        .animate-wiggle {
          animation: wiggle 1s ease-in-out infinite;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}