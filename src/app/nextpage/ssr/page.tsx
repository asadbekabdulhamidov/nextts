import React from 'react';

function ServerSR() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-12 text-center">
      {/* Title va qisqacha ta’rif */}
      <div>
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          SSR- <strong>Server-Side Rendering </strong>
        </h1>
        <p className="text-2xl  text-gray-700 max-w-2xl">
          SSR (Server-Side Rendering) — bu sahifa mazmuni serverda oldindan
          tayyorlanib, foydalanuvchiga to‘liq HTML ko‘rinishida yuboriladigan
          usuldir. Shu sababli sahifa tezroq ko‘rinadi va SEO uchun qulayroq
          bo‘ladi. Keyinchalik brauzer React kodini yuklab, interaktivlikni
          qo‘shib beradi. SSR odatda tezkor yuklanish va qidiruv tizimlari uchun
          moslashda qo‘llaniladi.. <br />
        </p>
      </div>

      {/* Bo‘sh joy (keyin yozish uchun) */}
      <p className="text-lg text-black text-[28px] mt-12 max-w-3xl">
        <strong>🎯 Hayotiy misol: </strong> <br />
        Endi oshxonaga kirdingiz. Ovqatingizni tayyor holda keltirishdi: qozonda
        qovurilgan, likopchaga solingan. Siz faqat yeyishingiz kerak. Tezroq
        bo‘ladi. 👉 Bu Next.js SSR
      </p>
    </div>
  );
}

export default ServerSR;
