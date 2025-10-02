import React from 'react';

function IncrementalSR() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-12 text-center">
      <div className="flex flex-col items-center  justify-center">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          ISR- <strong>Incremental Static Regeneration </strong>
        </h1>
        <p className="text-2xl  text-gray-700 max-w-2xl">
          ISR (Incremental Static Regeneration) — bu statik sahifalarni
          yaratishda dinamiklik qo‘shuvchi usuldir. U SSG kabi sahifani oldindan
          generatsiya qiladi, lekin ma’lumot yangilanganida sahifa belgilangan
          vaqtda qayta yaratiladi. Shu tariqa sayt doim yangilanib turadi,
          foydalanuvchi esa doimo tez va yangilangan kontentni ko‘radi.
        </p>
      </div>

      {/* Bo‘sh joy (keyin yozish uchun) */}
      <p className="text-lg text-black text-[28px] mt-12 max-w-3xl">
        <strong>🎯 Hayotiy misol: </strong> <br />
        Tasavvur qiling, do‘konda non bor. Siz keldingiz va sotib oldingiz.
        Lekin nonvoy ko‘rdi: nonlar biroz eski bo‘lib qolibdi. U orqa xonada
        yangisini pishiryapti. Keyingi mijoz kelganida yangilangan non oladi. 👉
        Bu Next.js ISR.
      </p>

      <div className=" bg-gray-50 flex items-center justify-center px-6 py-12">
        <div className="max-w-3xl w-full bg-white shadow-lg rounded-xl p-8">
          <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-10">
            🔑 Yakuniy taqqoslash
          </h1>
          <ul className="space-y-6 text-xl">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 text-2xl">👉</span>
              <p>
                <strong>CSR:</strong> hammasi brauzerda yig‘iladi
                <span className="text-gray-500"> (kechikadi)</span>.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 text-2xl">👉</span>
              <p>
                <strong>SSR:</strong> server tayyorlab yuboradi
                <span className="text-gray-500"> (tezroq, SEO yaxshi)</span>.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-600 text-2xl">👉</span>
              <p>
                <strong>SSG:</strong> oldindan tayyorlab qo‘yilgan statik
                fayllar
                <span className="text-gray-500"> (eng tez)</span>.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 text-2xl">👉</span>
              <p className="text-left">
                <strong>ISR:</strong> statik, lekin kerak bo‘lsa orqa fonda
                yangilanadi
                <span className="text-gray-500">
                  (ham tez, ham yangilanadigan)
                </span>
                .
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default IncrementalSR;
