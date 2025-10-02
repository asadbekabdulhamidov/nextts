'use client';
import { useState } from 'react';
import Link from 'next/link';

function NextSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* Hamburger button (faqat kichik ekranlarda ko‘rinadi) */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden p-4 text-white bg-gray-900 fixed top-4 left-4 z-50 rounded"
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-gray-900 text-white p-6 
          transform ${open ? 'translate-x-0' : '-translate-x-full'}
          transition-transform duration-300 
          md:translate-x-0 md:static md:block
        `}
      >
        <nav className="flex flex-col gap-4 text-2xl">
          <Link
            href="/nextpage"
            className="hover:text-blue-400"
            onClick={() => setOpen(false)}
          >
            Overview
          </Link>
          <Link
            href="/nextpage/reactNext"
            className="hover:text-blue-400"
            onClick={() => setOpen(false)}
          >
            ReactJs va NextJs
          </Link>
          <Link
            href="/nextpage/csr"
            className="hover:text-blue-400"
            onClick={() => setOpen(false)}
          >
            CSR
          </Link>
          <Link
            href="/nextpage/ssr"
            className="hover:text-blue-400"
            onClick={() => setOpen(false)}
          >
            SSR
          </Link>
          <Link
            href="/nextpage/ssg"
            className="hover:text-blue-400"
            onClick={() => setOpen(false)}
          >
            SSG
          </Link>
          <Link
            href="/nextpage/isr"
            className="hover:text-blue-400"
            onClick={() => setOpen(false)}
          >
            ISR
          </Link>
        </nav>
      </aside>

      {/* Overlay (sidebar ochilganda qora fon chiqadi) */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </div>
  );
}

export default NextSidebar;
