import Image from 'next/image';
import React from 'react';
// images
import CssImage from '@/images/css-img.svg';

function CssPage() {
  return (
    <section className="flex flex-col items-center justify-center h-full p-6 bg-gray-100">
      {/* CSS Logotipi */}
      <Image
        src={CssImage}
        alt="CSS Logo"
        width={250}
        height={250}
        className="mb-6"
      />

      {/* CSS haqida ma'lumot */}
      <h1 className="text-5xl font-extrabold text-blue-600 mb-6">
        CSS — Web Sahifalarning Bezaklari
      </h1>

      <p className="max-w-3xl text-lg text-gray-700 text-center leading-relaxed mb-6 text-[20px]">
        <span className="font-semibold">CSS (Cascading Style Sheets)</span> bu
        web sahifalarning ko‘rinishini, dizaynini va joylashuvini boshqaradigan
        texnologiya hisoblanadi. U orqali matnlarga rang berish, fonlar,
        margin/padding, border, animatsiya va sahifa dizaynining boshqa
        elementlarini belgilash mumkin.
      </p>

      <div className="max-w-3xl text-gray-700 text-center space-y-4 text-[20px]">
        <p>
          CSS yordamida web sahifalar <span className="italic">zamonaviy</span>{' '}
          va <span className="font-semibold">chiroyli</span> ko‘rinishga ega
          bo‘ladi. U HTML bilan birgalikda ishlaydi: HTML tuzilma bersa, CSS esa
          unga bezak va uslub qo‘shadi.
        </p>
      </div>
    </section>
  );
}

export default CssPage;
