'use client';

import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white py-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <div className="text-2xl font-bold">
          <Link href="/">Next.js</Link>
        </div>

        {/* Burger button (faqat mobile uchun) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          {isOpen ? '✖' : '☰'}
        </button>

        {/* Links */}
        <div className="hidden md:flex gap-6">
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

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 px-4 pb-4">
          <Link
            href="/"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            HTML
          </Link>
          <Link
            href="/csspage"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            CSS
          </Link>
          <Link
            href="/jspage"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            JavaScript
          </Link>
          <Link
            href="/reactpage"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            React.js
          </Link>
          <Link
            href="/nextpage"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            Next.js
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
