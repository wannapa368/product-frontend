'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateProduct() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [colors, setColors] = useState<string[]>([]);
  const [image, setImage] = useState<File | null>(null);


  const presetColors = [
    '#FF6B9D', '#FFB84D', '#4ECDC4', '#95E1D3', '#F38181',
    '#AA96DA', '#FCBAD3', '#A8D8EA', '#FFAAA5', '#FFD93D',
    '#6BCF7F', '#C780FA',
  ];

  const [currentColor, setCurrentColor] = useState(presetColors[0]);

  const addColor = () => {
    if (!colors.includes(currentColor)) {
      setColors([...colors, currentColor]);
    } else {
      alert('🐾 สีนี้มีอยู่แล้วนะ!');
    }
  };

  const removeColor = (color: string) => {
    setColors(colors.filter(c => c !== color));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!image) {
      alert('🐶 อย่าลืมใส่รูปสัตว์น้อยด้วยนะ!');
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    colors.forEach(color => {
      formData.append('colors', color);
    });
    formData.append('image', image);

    try {
      const res = await fetch('http://localhost:3000/products', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const err = await res.text();
        console.error('Backend error:', err);
        throw new Error(err);
      }

      alert('🎉 เพิ่มสัตว์น้อยเรียบร้อยแล้ว!');
      router.push('/products');
      router.refresh();

    } catch (error) {
      console.error('❌ Error:', error);
      alert('เกิดข้อผิดพลาด ลองใหม่อีกครั้งนะคะ');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-pink-50 to-blue-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 text-6xl opacity-20 animate-bounce" style={{ animationDuration: '3s' }}>🐾</div>
      <div className="absolute top-32 right-20 text-5xl opacity-20 animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.5s' }}>🐕</div>
      <div className="absolute bottom-20 left-32 text-6xl opacity-20 animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>🐈</div>
      <div className="absolute bottom-40 right-40 text-5xl opacity-20 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1.5s' }}>🦜</div>
      <div className="absolute top-1/2 left-20 text-4xl opacity-20 animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '2s' }}>🐰</div>
      <div className="absolute top-1/3 right-10 text-5xl opacity-20 animate-bounce" style={{ animationDuration: '3.8s', animationDelay: '0.8s' }}>🐹</div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 space-y-5 relative z-10 border-4 border-orange-200 animate-fadeIn"
        style={{
          animation: 'fadeIn 0.6s ease-out, floatIn 0.8s ease-out'
        }}
      >
        {/* Header with cute icons */}
        <div className="text-center space-y-2 pb-4 border-b-4 border-dashed border-orange-200">
          <div className="flex justify-center gap-3 text-4xl mb-2">
            <span className="animate-wiggle" style={{ animationDelay: '0s' }}>🐾</span>
            <span className="animate-wiggle" style={{ animationDelay: '0.2s' }}>🐕</span>
            <span className="animate-wiggle" style={{ animationDelay: '0.4s' }}>🐈</span>
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500">
            เพิ่มสัตว์เลี้ยงใหม่
          </h1>
          <p className="text-gray-600 font-medium">ร้านสัตว์เลี้ยงสุดน่ารัก 🏠</p>
        </div>

        {/* ชื่อสินค้า */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 font-bold text-gray-700">
            <span className="text-2xl">🏷️</span>
            ชื่อสัตว์น้อย
          </label>
          <input
            type="text"
            placeholder="เช่น ลูกหมาโกลเด้น, ลูกแมวเปอร์เซีย"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border-3 border-orange-200 p-4 rounded-2xl font-semibold text-gray-800 focus:border-pink-400 focus:ring-4 focus:ring-pink-200 transition-all duration-300 outline-none bg-orange-50/50"
            required
          />
        </div>

        {/* ราคา */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 font-bold text-gray-700">
            <span className="text-2xl">💰</span>
            ราคา (บาท)
          </label>
          <input
            type="number"
            placeholder="0"
            value={price}
            onChange={e => setPrice(e.target.value)}
            className="w-full border-3 border-orange-200 p-4 rounded-2xl font-semibold text-gray-800 focus:border-pink-400 focus:ring-4 focus:ring-pink-200 transition-all duration-300 outline-none bg-orange-50/50"
            required
          />
        </div>

        {/* รูปภาพ */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 font-bold text-gray-700">
            <span className="text-2xl">📸</span>
            รูปสัตว์น้อย
          </label>
          <div className="relative text-black">
            <input
              type="file"
              accept="image/*"
              onChange={e => setImage(e.target.files?.[0] || null)}
              className="w-full p-4 border-3 border-dashed border-orange-300 rounded-2xl bg-gradient-to-br from-orange-50 to-pink-50 cursor-pointer hover:border-pink-400 transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:font-semibold file:bg-pink-400 file:text-white hover:file:bg-pink-500 file:cursor-pointer"
              required
            />
          </div>
          {image && (
            <p className="text-sm text-green-600 font-semibold flex items-center gap-2">
              ✅ เลือกรูปแล้ว: {image.name}
            </p>
          )}
        </div>

        {/* เลือกสี */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 font-bold text-gray-700">
            <span className="text-2xl">🎨</span>
            สีของสัตว์
          </label>

          <div className="flex gap-3 items-center">
            <input
              type="color"
              value={currentColor}
              onChange={e => setCurrentColor(e.target.value)}
              className="w-16 h-16 rounded-xl cursor-pointer border-4 border-white shadow-lg"
            />

            <button
              type="button"
              onClick={addColor}
              className="px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-black rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <span className="text-xl">+</span>
              เพิ่มสี
            </button>
          </div>

          {/* Preset colors */}
          <div className="flex gap-2 flex-wrap p-3 bg-gradient-to-r from-orange-50 to-pink-50 rounded-2xl">
            {presetColors.map(color => (
              <button
                key={color}
                type="button"
                onClick={() => setCurrentColor(color)}
                className="w-10 h-10 rounded-full border-4 border-white shadow-md hover:scale-110 transition-transform duration-200"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>

        {/* สีที่เลือก */}
        {colors.length > 0 && (
          <div className="space-y-2">
            <p className="font-bold text-gray-700 flex items-center gap-2">
              <span className="text-xl">🌈</span>
              สีที่เลือก:
            </p>
            <div className="flex gap-2 flex-wrap p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
              {colors.map(color => (
                <span
                  key={color}
                  className="px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-md border-2 border-white text-white hover:scale-105 transition-transform duration-200"
                  style={{ backgroundColor: color }}
                >
                  {color}
                  <button 
                    type="button" 
                    onClick={() => removeColor(color)}
                    className="bg-white/30 hover:bg-white/50 rounded-full w-5 h-5 flex items-center justify-center font-bold transition-colors"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 text-white font-black py-4 rounded-2xl text-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 mt-6"
        >
          <span className="text-2xl">💾</span>
          บันทึกสัตว์น้อย
          <span className="text-2xl">🐾</span>
        </button>

        {/* Footer decoration */}
        <div className="text-center pt-4 border-t-4 border-dashed border-orange-200">
          <p className="text-gray-500 text-sm font-medium flex items-center justify-center gap-2">
            <span>🐕</span>
            ขอบคุณที่ใช้บริการ
            <span>🐈</span>
          </p>
        </div>
      </form>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes floatIn {
          from {
            transform: translateY(30px);
          }
          to {
            transform: translateY(0);
          }
        }

        @keyframes wiggle {
          0%, 100% {
            transform: rotate(-3deg);
          }
          50% {
            transform: rotate(3deg);
          }
        }

        .animate-wiggle {
          animation: wiggle 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}