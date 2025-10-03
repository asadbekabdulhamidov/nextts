import Image from 'next/image';
import nextLogo from '@/images/next-img.png'; // o'z logongizni shu yerdan qo'shing

export default function NextPage() {
  return (
    <div className="h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-6 text-center">
      {/* Logo */}
      <div className="mb-6">
        <Image src={nextLogo} alt="Next.js Logo" width={200} height={150} />
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
        Next.js <br /> <br /> React Dasturlashning Keyingi Bosqichi
      </h1>

      {/* Description */}
      <p className="max-w-3xl text-xl text-gray-700 leading-relaxed">
        <span className="font-semibold">Next.js</span> — bu React asosidagi
        kuchli framework bo‘lib, u <strong>serverda render qilish (SSR)</strong>
        ,<strong>statik sahifalar yaratish (SSG)</strong>,
        <strong>API yo‘llari</strong> va
        <strong>SEO uchun optimizatsiya</strong> kabi imkoniyatlarni taqdim
        etadi. Next.js yordamida tez, xavfsiz va zamonaviy web ilovalar yaratish
        mumkin.
      </p>

      <p className="max-w-3xl text-xl text-gray-700 leading-relaxed mt-6">
        Agar <strong>HTML</strong> sahifaga tuzilma bersa,
        <strong>CSS</strong> unga dizayn qo‘shadi,
        <strong>JavaScript</strong> esa interaktivlik olib kiradi. Shunda{' '}
        <span className="font-semibold">Next.js</span> bu jarayonni yanada
        mukammal qiladi — ya’ni React ilovalaringizni yanada kuchliroq,
        samaraliroq va SEO-ga mosroq qiladi.
      </p>
    </div>
  );
}
