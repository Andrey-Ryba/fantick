'use client'; // Обязательно для интерактивных компонентов

import { useState } from 'react';

export default function Home() {
  const [brand, setBrand] = useState('');
  const [description, setDescription] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generateDesign = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/generate-style', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brand_name: brand, description: description }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Ошибка:', error);
      alert('Бэкенд не отвечает! Проверь, запущен ли Python-сервер.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen p-8 transition-all duration-500" 
          style={{ backgroundColor: result?.bg || '#ffffff', color: result?.text || '#000000', fontFamily: result?.font || 'sans-serif' }}>
      
      <div className="max-w-2xl mx-auto space-y-6 bg-white/10 p-8 rounded-xl backdrop-blur-md shadow-2xl">
        <h1 className="text-4xl font-bold">Loomin AI Designer</h1>
        
        <div className="space-y-4">
          <input 
            className="w-full p-3 rounded border text-black" 
            placeholder="Название бренда" 
            onChange={(e) => setBrand(e.target.value)} 
          />
          <textarea 
            className="w-full p-3 rounded border text-black" 
            placeholder="О чем ваш проект?" 
            onChange={(e) => setDescription(e.target.value)} 
          />
          <button 
            onClick={generateDesign}
            disabled={loading}
            className="w-full py-4 rounded-lg font-bold text-white transition-transform active:scale-95"
            style={{ backgroundColor: result?.primary || '#3b82f6', borderRadius: `${result?.radius || 8}px` }}
          >
            {loading ? 'Магия ИИ в процессе...' : 'Сгенерировать стиль'}
          </button>
        </div>

        {result && (
          <div className="mt-8 p-6 border-t border-white/20">
            <h2 className="text-xl font-semibold mb-4">Результат от ИИ:</h2>
            <p className="mb-4 italic opacity-80">{result.explanation}</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded border" style={{ borderColor: result.secondary }}>
                <p>Акцентный цвет: {result.primary}</p>
              </div>
              <div className="p-4 rounded border" style={{ borderColor: result.secondary }}>
                <p>Шрифт: {result.font}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}