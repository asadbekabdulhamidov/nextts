export default function ReactNext() {
  return (
    <div className=" bg-white px-8 py-16 flex items-center">
      <div className="max-w-6xl mx-auto w-full space-y-20">
        {/* Title */}
        <section className="text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Next.js ga Kirish
          </h1>
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto">
            React asosida qurilgan eng mashhur va kuchli frameworklardan biri
          </p>
        </section>

        <div className="flex flex-wrap justify-center gap-30">
          {/* Slide 1 - Nima uchun Next.js */}
          <section>
            <h2 className="text-3xl font-bold text-blue-600 mb-6    ">
              🔹 Nima uchun Next.js?
            </h2>
            <ul className="list-disc list-inside text-xl text-gray-800 space-y-3 max-w-3xl mx-auto">
              <li>Serverda render qilish (SSR) imkoniyati</li>
              <li>Statik sahifalar generatsiyasi (SSG)</li>
              <li>SEO uchun juda qulay</li>
              <li>Routing tizimi oddiy va avtomatik</li>
              <li>API yaratish imkoniyati</li>
            </ul>
          </section>

          {/* Slide 2 - React va Next farqi */}
          <section>
            <h2 className="text-3xl font-bold text-green-600 mb-6   ">
              🔹 React va Next.js farqlari
            </h2>
            <ul className="list-disc list-inside text-xl text-gray-800 space-y-3 max-w-3xl mx-auto">
              <li>
                <strong>React:</strong> faqat frontend kutubxona
              </li>
              <li>
                <strong>Next.js:</strong> to‘liq framework (frontend + backend
                API)
              </li>
              <li>React’da faqat client-side rendering</li>
              <li>Next’da SSR, SSG va ISR bor</li>
            </ul>
          </section>
          <section>
            <h2 className="text-3xl font-bold text-red-600 mb-6     ">
              🔹 Afzalliklari
            </h2>
            <ul className="list-disc list-inside text-xl text-gray-800 space-y-3 max-w-3xl mx-auto">
              <li>⚡ Juda tez ishlash</li>
              <li>🔍 SEO optimizatsiya</li>
              <li>👨‍💻 Developer uchun qulay tajriba</li>
              <li>🎨 TypeScript, TailwindCSS bilan integratsiya</li>
            </ul>
          </section>
        </div>

        {/* Slide 4 - Afzalliklari */}
      </div>
    </div>
  );
}
