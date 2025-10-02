import React from 'react';

function StaticSG() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-12 text-center">
      {/* Title va qisqacha ta’rif */}
      <div>
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          SSG- <strong>Static Site Generation </strong>
        </h1>
        <p className="text-2xl  text-gray-700 max-w-2xl">
          SSG (Static Site Generation) — bu sahifalar build jarayonida serverda
          oldindan HTML ko‘rinishida tayyorlab qo‘yiladigan usuldir.
          Foydalanuvchi saytga kirganda, unga allaqachon tayyor bo‘lgan sahifa
          tezkor tarzda ko‘rsatiladi. Bu usul tezlik va xavfsizlikni oshiradi,
          serverga yukni kamaytiradi hamda SEO uchun ham samarali hisoblanadi.
        </p>
      </div>

      {/* Bo‘sh joy (keyin yozish uchun) */}
      <p className="text-lg text-black text-[28px] mt-12 max-w-3xl">
        <strong>🎯 Hayotiy misol: </strong> <br />
        Nonvoyxona misoli. Nonvoy kechasi mingta non yopib qo‘yadi. Ertalab
        mijoz kelsa, tayyor nonni olib ketadi. Juda tez, SEO ham yaxshi. 👉 Bu
        Next.js SSG.
      </p>
    </div>
  );
}

export default StaticSG;
