import React, { useState } from 'react';
import { Camera, ChevronDown, Search } from 'lucide-react';

const HeroSearch = () => {
  const [platform, setPlatform] = useState('Instagram');
  const [query, setQuery] = useState('travel');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log({ platform, query });
  };

  return (
    <div className="text-center max-w-4xl mx-auto px-4 pt-12 pb-8">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
        Grow Your Brand With Creators
      </h1>
      <p className="mt-4 text-sm md:text-base text-neutral-300">
        One place to find creators, create campaigns, track performance, and pay securely.
      </p>
    </div>
  );
};

export default HeroSearch;