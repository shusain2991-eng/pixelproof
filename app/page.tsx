'use client';

import { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import AdCard from './components/AdCard';
import { supabase } from '@/lib/supabase';

export default function Home() {
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const cardRef = useRef<HTMLDivElement>(null); // Reference to the image container

    const handleGenerate = async () => {
    if (!review.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ review }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate');
      
      // Show the result to the user immediately
      setResult(data);

      // --- NEW: Save to Supabase Database ---
      const { error: dbError } = await supabase
        .from('generations')
        .insert([
          { review_text: review, result_json: data }
        ]);
      
      if (dbError) {
        console.error("Database save failed:", dbError.message);
        // We don't throw an error here because the generation itself was successful!
      } else {
        console.log("Successfully saved to database!");
      }

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

    const handleDownload = async () => {
    if (!cardRef.current) return;
    
    try {
      // html-to-image natively supports all modern Tailwind CSS classes
      const dataUrl = await toPng(cardRef.current, { 
        cacheBust: true,
        pixelRatio: 2 // Makes it high-resolution (Retina quality)
      });
      
      const link = document.createElement('a');
      link.download = 'pixelproof-ad.png';
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to generate image. Check the console for details.");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-8 flex flex-col items-center">
      <div className="max-w-3xl w-full space-y-8">
        <div className="text-center space-y-2">
        </div>

        {/* Input */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Paste a customer review here..."
            className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? 'Generating...' : 'Generate Ad'}
          </button>
        </div>

        {error && <div className="bg-red-50 text-red-700 p-4 rounded-lg">{error}</div>}

        {/* Results */}
        {result && !error && (
          <div className="space-y-8">
            {/* Visual Preview */}
            <div className="flex flex-col items-center space-y-4">
              <div className="shadow-2xl rounded-xl overflow-hidden">
                <AdCard ref={cardRef} result={result} />
              </div>
              <button
                onClick={handleDownload}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-transform hover:scale-105"
              >
                Download Image (PNG)
              </button>
            </div>

            {/* Text Variations */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase">Other Copy Variations</h3>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-xs font-bold text-indigo-600">Story-Driven</span>
                <p className="text-gray-800">{result.copy_2}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-xs font-bold text-indigo-600">Question Hook</span>
                <p className="text-gray-800">{result.copy_3}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}