export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-2xl font-bold mb-4">このアプリは管理者専用です</h1>
      <p className="text-gray-600">ログインは <code className="bg-gray-100 px-2 py-1 rounded">/admin</code> から行ってください。</p>
    </main>
  );
}
