'use client';

import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white py-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <div className="text-2xl font-bold">
          <Link href="/">Next.js</Link>
        </div>

        {/* Links */}
        <div className="flex gap-6">
          <Link href="/" className="hover:text-blue-400 transition">
            HTML
          </Link>
          <Link href="/csspage" className="hover:text-blue-400 transition">
            CSS
          </Link>
          <Link href="/jspage" className="hover:text-blue-400 transition">
            JavaScript
          </Link>
          <Link href="/reactpage" className="hover:text-blue-400 transition">
            React.js
          </Link>
          <Link href="/nextpage" className="hover:text-blue-400 transition">
            Next.js
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
