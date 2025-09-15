import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="h-17 bg-purple-600 flex justify-between px-3 items-center text-white">
      <div className="logo font-bold text-2xl">
        <Link href="/">URL-Shortner</Link>
      </div>
      <ul className="gap-8 flex justify-center items-center">
        <Link href="/">
          <li>Home</li>
        </Link>
        <Link href="/about">
          <li>About</li>
        </Link>
        <Link href="/shorten">
          <li>Shorten</li>
        </Link>
        <Link href="/contact">
          <li>Contact Us</li>
        </Link>
        <li className="flex gap-5">
          <Link href="/shorten">
            <button className="bg-purple-400 cursor-pointer rounded-lg shadow-lg p-3 py-1 font-bold">
              Try Now
            </button>
          </Link>
          <a
            href="https://github.com/raviraj-01"
            target="_blank"
            rel="noopener noreferrer">
            <button className="bg-purple-400 cursor-pointer rounded-lg shadow-lg p-3 py-1 font-bold">
              Github
            </button>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
