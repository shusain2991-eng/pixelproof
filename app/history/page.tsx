'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function HistoryPage() {
  const [generations, setGenerations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      // Fetch all rows, ordered by newest first
      const { data, error } = await supabase
        .from('generations')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) {
        setGenerations(data);
      }
      setLoading(false);
    };

    fetchHistory();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-indigo-600">Your Ad History</h1>
            <p className="text-gray-600">All your generated ad creatives in one place.</p>
          </div>
          <Link 
            href="/" 
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            + Create New Ad
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20 text-gray-500">Loading your history...</div>
        )}

        {/* Empty State */}
        {!loading && generations.length === 0 && (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
            <p className="text-xl text-gray-500 mb-4">You haven't generated any ads yet!</p>
            <Link href="/" className="text-indigo-600 font-bold hover:underline">
              Go create your first one →
            </Link>
          </div>
        )}

        {/* History List */}
        <div className="space-y-4">
          {generations.map((item) => (
            <div 
              key={item.id} 
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">
                  {item.result_json.pain_point}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(item.created_at).toLocaleDateString()}
                </span>
              </div>
              
              <p className="text-gray-700 mb-4 line-clamp-2">
                "{item.review_text}"
              </p>

              <div className="pt-4 border-t border-gray-100">
                <span className="text-sm font-bold text-gray-800">Main Ad Copy:</span>
                <p className="text-gray-600 mt-1">{item.result_json.copy_1}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}