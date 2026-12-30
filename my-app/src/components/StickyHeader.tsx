'use client'

import React from 'react'
import Link from 'next/link'
import { useEffect, useState } from "react"

function Menu() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <svg
      className="menu-icon"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 5h16M4 12h16M4 19h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <button
        className="block md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        <Menu />
      </button>

      {menuOpen && (
        <nav className="absolute right-0 top-full z-50 flex flex-col gap-4 bg-black p-4 shadow-lg">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/repos">Repos</Link>
        </nav>
      )}
    </div>
  );
}

export default function StickyHeader() {
  return (
    <header className="
      sticky 
      text-white 
      top-0 
      bg-black 
      p-4 
      shadow 
      z-50  
      w-full 
      flex 
      items-baseline 
      justify-between
    ">
      <Link href="/" className="text-xl font-bold">icewarbler.github.io</Link>
      <Navigation />
      <nav className="flex space-x-6 justify-end hidden md:block">
        <a href="/repos" 
          className="
            px-4 py-2 
            hover:rounded hover:bg-gray-100 
            transition
        ">
          Repos
        </a>
        <a href="/about" 
          className="
            px-4 py-2 
            hover:rounded hover:bg-gray-100 
            transition
        ">
          About
        </a>
      </nav>
    </header>
  );
}