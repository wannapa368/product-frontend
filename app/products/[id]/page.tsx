'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();

  const API_URL = `http://localhost:3000/products/${id}`;

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [colors, setColors] = useState<string[]>([]);
  const [currentColor, setCurrentColor] = useState('#FF6B9D');

  const presetColors = [
    '#FF6B9D', '#FFB84D', '#4ECDC4', '#95E1D3', '#F38181',
    '#AA96DA', '#FCBAD3', '#A8D8EA', '#FFAAA5', '#FFD93D',
    '#6BCF7F', '#C780FA',
  ];

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();

    setName(data.name);
    setPrice(String(data.price));
    setDescription(data.description || '');
    setColors(data.colors || []);
  };

  const addColor = () => {
    if (!colors.includes(currentColor)) {
      setColors([...colors, currentColor]);
    }
  };

  const removeColor = (color: string) => {
    setColors(colors.filter(c => c !== color));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('description', description);

    colors.forEach(color => {
      formData.append('colors', color);
    });

    try {
      const res = await fetch(API_URL, {
        method: 'PUT',
        body: formData, // ❌ อย่าตั้ง Content-Type
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.message?.[0] || '❌ แก้ไขไม่สำเร็จ');
        return;
      }

      alert('🎉 แก้ไขข้อมูลสัตว์น้อยเรียบร้อย!');
      router.push('/products');
      router.refresh();
    } catch (error) {
      alert('⚠️ เกิดข้อผิดพลาด ลองใหม่อีกครั้งนะคะ');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-pink-50 to-blue-100 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white p-8 rounded-3xl shadow-2xl border-4 border-orange-200 space-y-5"
      >
        <h1 className="text-3xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
          ✏️ แก้ไขข้อมูลสัตว์น้อย
        </h1>

        {/* ชื่อ */}
        <div>
          <label className="font-bold">🏷️ ชื่อ</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full p-3 border-2 rounded-xl"
            required
          />
        </div>

        {/* ราคา */}
        <div>
          <label className="font-bold">💰 ราคา</label>
          <input
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            className="w-full p-3 border-2 rounded-xl"
            required
          />
        </div>

        {/* รายละเอียด */}
        <div>
          <label className="font-bold">📝 รายละเอียด</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={4}
            className="w-full p-3 border-2 rounded-xl"
          />
        </div>

        {/* สี */}
        <div className="space-y-3">
          <label className="font-bold">🎨 สีของสัตว์</label>

          <div className="flex gap-3 items-center">
            <input
              type="color"
              value={currentColor}
              onChange={e => setCurrentColor(e.target.value)}
              className="w-14 h-14 rounded-xl"
            />
            <button
              type="button"
              onClick={addColor}
              className="px-4 py-2 bg-pink-400 text-white rounded-full font-bold"
            >
              เพิ่มสี
            </button>
          </div>

          {/* Preset */}
          <div className="flex gap-2 flex-wrap">
            {presetColors.map(color => (
              <button
                key={color}
                type="button"
                onClick={() => setCurrentColor(color)}
                className="w-8 h-8 rounded-full border"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          {/* สีที่เลือก */}
          {colors.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {colors.map(color => (
                <span
                  key={color}
                  className="px-3 py-1 rounded-full text-white flex items-center gap-2"
                  style={{ backgroundColor: color }}
                >
                  {color}
                  <button
                    type="button"
                    onClick={() => removeColor(color)}
                    className="bg-white/30 rounded-full w-4 h-4 text-xs"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* ปุ่ม */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-orange-400 to-pink-400 text-white font-black rounded-2xl"
        >
          💾 บันทึกการแก้ไข
        </button>

        <button
          type="button"
          onClick={() => router.push('/products')}
          className="w-full py-3 bg-gray-200 rounded-2xl font-bold"
        >
          ↩️ ยกเลิก
        </button>
      </form>
    </div>
  );
}
