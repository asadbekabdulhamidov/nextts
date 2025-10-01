import Image from 'next/image';
import React from 'react';
// images
import ReactImage from '@/images/react-logo.png'; // src/images ichiga qo‘yib qo‘yishingiz kerak

function ReactPage() {
  return (
    <section className="flex flex-col items-center justify-center h-full p-6 bg-gray-100">
      {/* React Logotipi */}
      <Image
        src={ReactImage}
        alt="React Logo"
        width={250}
        height={250}
        className="mb-6 animate-spin-slow" // agar Tailwind'da custom spin qo‘shsangiz aylantirib qo‘yish mumkin 😎
      />

      {/* React haqida ma'lumot */}
      <h1 className="text-5xl font-extrabold text-cyan-500 mb-6">
        React.js — Zamonaviy UI Kutubxonasi
      </h1>

      <p className="max-w-3xl text-lg text-gray-700 text-center leading-relaxed mb-6 text-[20px]">
        <span className="font-semibold">React.js</span> — bu{' '}
        <span className="italic">Facebook</span> (hozirgi Meta) tomonidan ishlab
        chiqilgan <span className="font-semibold">JavaScript kutubxonasi</span>.
        U yordamida foydalanuvchi interfeyslarini (UI) samarali va tez yaratish
        mumkin. React komponentlarga asoslangan bo‘lib, har bir UI elementini
        qayta ishlatish imkonini beradi.
      </p>

      <div className="max-w-3xl text-gray-700 text-center space-y-4 text-[20px]">
        <p>
          React Virtual DOM texnologiyasidan foydalanadi, bu esa sahifani tezroq
          yangilash imkonini beradi. Har safar o‘zgarish bo‘lganda faqat kerakli
          qismlar yangilanadi, butun sahifa qayta chizilmaydi.
        </p>

        <ul className="list-disc text-left mx-auto w-fit space-y-2">
          <li>
            <span className="font-semibold">Komponentlar</span> — UI ni kichik,
            qayta ishlatiladigan qismlarga bo‘lish imkonini beradi.
          </li>
          <li>
            <span className="font-semibold">JSX</span> — JavaScript ichida HTML
            yozish imkonini beruvchi sintaksis.
          </li>
          <li>
            <span className="font-semibold">State va Props</span> — ma’lumotni
            boshqarish va komponentlar orasida uzatish imkonini beradi.
          </li>
          <li>
            <span className="font-semibold">Hooklar</span> — (masalan,
            <code>useState</code>, <code>useEffect</code>) React’ga qo‘shimcha
            imkoniyatlar qo‘shadi.
          </li>
        </ul>

        <p>
          React hozirda eng mashhur frontend texnologiyalaridan biri bo‘lib,
          <span className="font-semibold">
            {' '}
            Facebook, Instagram, Netflix, Airbnb, WhatsApp{' '}
          </span>{' '}
          kabi yirik kompaniyalar tomonidan qo‘llaniladi.
        </p>
      </div>
    </section>
  );
}

export default ReactPage;
