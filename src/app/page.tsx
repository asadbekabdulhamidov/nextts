import Image from 'next/image';
import React from 'react';
// images
import HtmlImage from '@/images/html-img.png';

function Home() {
  return (
    <section className="flex flex-col items-center justify-center h-full p-6 bg-gray-100">
      {/* HTML Logotipi */}
      <Image
        src={HtmlImage}
        alt="HTML Logo"
        width={250}
        height={250}
        className="mb-6"
      />

      {/* HTML haqida ma'lumot */}
      {/* HTML haqida ma'lumot */}
      <h1 className="text-5xl font-extrabold text-orange-600 mb-6">
        HTML — Web Sahifalarning Asosi
      </h1>

      <p className="max-w-3xl text-lg text-gray-700 text-center leading-relaxed mb-6 text-[20px]">
        <span className="font-semibold">HTML (HyperText Markup Language)</span>
        bu internetdagi barcha web sahifalarning{' '}
        <span className="italic">suyak qismi</span> hisoblanadi. U yordamida
        sahifalarning tuzilmasi yaratiladi: matn, rasm, havola, jadval, formalar
        va boshqa elementlar joylashtiriladi.
      </p>

      <div className="max-w-3xl text-gray-700 text-center  space-y-4 text-[20px]">
        <p>
          HTML dasturlash tili emas, balki{' '}
          <span className="underline">markup language</span> — ya’ni, belgilar
          yordamida sahifaning tuzilishini ifodalash tilidir. CSS va JavaScript
          bilan birgalikda u web dasturlashning asosiy poydevorini tashkil
          qiladi.
        </p>
      </div>
    </section>
  );
}

export default Home;
