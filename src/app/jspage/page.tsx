import Image from 'next/image';
import React from 'react';
// images
import JsImage from '@/images/javascript-img.webp'; // siz rasmni src/images ichiga qo‘yishingiz kerak

function JavascriptPage() {
  return (
    <section className="flex flex-col items-center justify-center h-full p-6 bg-gray-100">
      {/* JavaScript Logotipi */}
      <Image
        src={JsImage}
        alt="JavaScript Logo"
        width={250}
        height={250}
        className="mb-6"
      />

      {/* JavaScript haqida ma'lumot */}
      <h1 className="text-5xl font-extrabold text-yellow-500 mb-6">
        JavaScript — Web Sahifalarning Miya Qismi
      </h1>

      <p className="max-w-3xl text-lg text-gray-700 text-center leading-relaxed mb-6 text-[20px]">
        <span className="font-semibold">JavaScript</span> — bu web
        dasturlashning eng muhim texnologiyalaridan biri bo‘lib, u sahifalarni{' '}
        <span className="italic">interaktiv</span> qiladi. JavaScript yordamida
        tugmalar bosilganda amal bajarish, ma’lumotlarni yangilash,
        animatsiyalar va dinamik kontent yaratish mumkin.
      </p>

      <div className="max-w-3xl text-gray-700 text-center space-y-4 text-[20px]">
        <p>
          HTML sahifaga <span className="font-semibold">tuzilma</span> bersa,
          CSS unga <span className="font-semibold">dizayn</span> qo‘shadi,
          JavaScript esa unga <span className="font-semibold">jon</span>{' '}
          bag‘ishlaydi. Shuning uchun u ko‘pincha web dasturlashning “miyasi”
          deb ataladi.
        </p>
      </div>
    </section>
  );
}

export default JavascriptPage;
