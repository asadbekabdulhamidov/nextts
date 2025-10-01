import React from 'react';
import Link from 'next/link';

function Footer() {
  return (
    <div className="bg-gray-900 text-white py-6 mt-10">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        {/* Logo yoki nom */}
        <div className="text-xl font-bold mb-4 md:mb-0">
          <Link href="/">Next.js Project</Link>
        </div>

        {/* Navigatsiya linklari */}
        <div className="flex gap-6 mb-4 md:mb-0">
          <Link href="/html" className="hover:text-orange-400 transition">
            HTML
          </Link>
          <Link href="/css" className="hover:text-blue-400 transition">
            CSS
          </Link>
          <Link href="/javascript" className="hover:text-yellow-400 transition">
            JavaScript
          </Link>
          <Link href="/react" className="hover:text-cyan-400 transition">
            React.js
          </Link>
          <Link href="/next" className="hover:text-purple-400 transition">
            Next.js
          </Link>
        </div>

        {/* CopyRight */}
        <p className="text-sm text-gray-400 text-center md:text-right">
          © {new Date().getFullYear()} My Next.js Project. Barcha huquqlar
          himoyalangan.
        </p>
      </div>
    </div>
  );
}

export default Footer;
