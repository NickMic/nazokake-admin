'use client';

import { supabase } from '@/lib/supabaseClient';
import { useEffect, useState } from 'react';

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (data?.user) {
        setUser(data.user);
      }
    };
    fetchUser();
  }, []);

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: 'https://nazokake-admin.vercel.app/admin', // Vercel本番URLに合わせて
      },
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold mb-6">管理者ページ</h1>

      {!user ? (
        <button
          onClick={handleLogin}
          className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800"
        >
          GitHubでログイン
        </button>
      ) : (
        <div className="text-center">
          <p className="mb-4 text-gray-700">ログイン中: {user.email}</p>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700"
          >
            ログアウト
          </button>
        </div>
      )}
    </main>
  );
}
