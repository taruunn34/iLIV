import React from 'react';

const Navbar = () => {
  return (
    <header className="w-full bg-white py-4 px-6 md:px-12 flex items-center justify-center">
      {/* Brand Logo */}
      <a href="/" className="flex items-center gap-1.5 text-2xl font-extrabold tracking-tight text-neutral-900">
        <span className='text-4xl'>ìLIV</span>
        <span className='flex items-center gap-1.5 text-sm font-bold tracking-tight text-neutral-500 pt-4 italic'>by Ai STACK
        <span className="inline-block w-3 h-3 rounded-full bg-gradient-to-tr from-pink-500 to-purple-400"></span>
        </span>
      </a>
    </header>
  );
};

export default Navbar;