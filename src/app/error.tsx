'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-red-50 text-red-700">
      <h2 className="text-3xl font-bold mb-4">❌ Xatolik yuz berdi!</h2>
      <p className="mb-6">{error.message}</p>
      <button
        onClick={() => reset()}
        className="px-6 py-3 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition"
      >
        Qayta urinib ko‘rish 🔄
      </button>
    </div>
  );
}
