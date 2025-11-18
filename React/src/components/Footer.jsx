import React from 'react';

export default function Footer() {
  return (
    <footer className="h-14 bg-gray-800 to-gray-900 text-white flex items-center justify-center px-4 md:px-28">
      <div className="text-center">
        <p className="text-gray-400 text-sm md:text-base">
          Crafted with ❤ by{" "}
          <span className="text-green-400 font-semibold text-base md:text-lg">Siphan</span>
        </p>
      </div>
    </footer>
  );
}