export default function ClientSR() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-12 text-center">
      {/* Title va qisqacha ta’rif */}
      <div>
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          CSR- <strong>Bu Reactdagi rendering</strong>
        </h1>
        <p className="text-2xl  text-gray-700 max-w-2xl">
          CSR (Client-Side Rendering) — bu sahifani foydalanuvchining brauzeri
          ichida JavaScript yordamida to‘liq yig‘ib chiqish usuli. Server faqat
          asosiy HTML skeletini yuboradi, qolgan barcha ma’lumot va
          interaktivlik brauzerda yuklanadi. Shu sababli dastlabki yuklanish
          sekinroq bo‘lishi mumkin, ammo foydalanuvchi ilova ichida tezroq
          harakatlanadi. <br />
        </p>
      </div>

      {/* Bo‘sh joy (keyin yozish uchun) */}
      <p className="text-lg text-black text-[28px] mt-12 max-w-3xl">
        <strong>🎯 Hayotiy misol: </strong> <br />
        Tasavvur qiling, siz oshxonaga kirdingiz. Ovqat buyurtma berdingiz,
        lekin sizga bo‘sh likopcha keltirishdi. Boshqa hammasini o‘zingiz
        yig‘ishingiz kerak: nonni alohida, salatni alohida, qovurmani alohida.
        Tayyor bo‘lishi vaqt oladi. 👉 Bu React’ning oddiy ishlashi.
      </p>
    </div>
  );
}
