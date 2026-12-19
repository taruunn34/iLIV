
import React, { useState } from "react";
import {
  Sparkles,
  Users,
  TrendingUp,
  ArrowUpRight,
  BadgeCheck,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  "All",
  "Lifestyle",
  "Beauty & Skincare",
  "Fashion",
  "Tech & UGC",
  "Fitness",
];

const creatorsData = [
  {
    id: 1,
    name: "Nadine Social",
    handle: "@nadine.social",
    category: "Lifestyle",
    location: "Mumbai, IN",
    reach: "42.5k",
    engagement: "5.9%",
    rate: "₹8,000+",
    bio: "Trend-first short videos engineered for maximum retention and brand recall.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&auto=format&fit=crop&q=80",
    verified: true,
  },
  {
    id: 2,
    name: "Deepika UGC",
    handle: "@deepika.ugc",
    category: "Beauty & Skincare",
    location: "Delhi, IN",
    reach: "28.5k",
    engagement: "5.4%",
    rate: "₹5,000+",
    bio: "Authentic product demos and clean skincare unboxings built for high-converting ads.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
    verified: true,
  },
  {
    id: 3,
    name: "Kim Yev Studio",
    handle: "@kimyev.studio",
    category: "Fashion",
    location: "Bengaluru, IN",
    reach: "17k",
    engagement: "4.8%",
    rate: "₹6,500+",
    bio: "Aesthetic lookbook storytelling that turns everyday scrolls into signature style.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80",
    verified: false,
  },
  {
    id: 4,
    name: "Aarav Tech",
    handle: "@aarav.creates",
    category: "Tech & UGC",
    location: "Noida, IN",
    reach: "64k",
    engagement: "6.2%",
    rate: "₹12,000+",
    bio: "Crisp gadget breakdowns, app walkthroughs, and scroll-stopping hooks for D2C tech.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&auto=format&fit=crop&q=80",
    verified: true,
  },
  {
    id: 5,
    name: "Disha Collective",
    handle: "@dishacollective",
    category: "Lifestyle",
    location: "Pune, IN",
    reach: "58k",
    engagement: "6.7%",
    rate: "₹10,000+",
    bio: "High-energy brand stories and honest reviews that Gen-Z audiences actually trust.",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&auto=format&fit=crop&q=80",
    verified: true,
  },
  {
    id: 6,
    name: "Rohan Fit",
    handle: "@rohan.moves",
    category: "Fitness",
    location: "Hyderabad, IN",
    reach: "39k",
    engagement: "5.1%",
    rate: "₹7,500+",
    bio: "Practical workout reels, supplement reviews, and daily routine content with high saves.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
    verified: false,
  },
];

const OurCreators = ({ onBookCreator }) => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCreators =
    activeCategory === "All"
      ? creatorsData
      : creatorsData.filter((creator) => creator.category === activeCategory);

  return (
    <section
      id="creators"
      className="w-full bg-white text-neutral-900 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-700">
            <Sparkles size={13} className="text-[#ff4d79]" />
            CURATED TALENT
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mt-4">
            Meet Our <span className="text-[#ff4d79]">Creators</span>
          </h2>

          <p className="text-neutral-500 text-sm sm:text-base mt-3 leading-7">
            Handpicked UGC creators and storytellers ready to bring your brand
            campaigns to life.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-10">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-[#2c2c2c] text-white shadow-sm"
                    : "bg-[#f5f5f5] text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Creators Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCreators.map((creator) => (
            <div
              key={creator.id}
              className="group bg-[#f5f5f5] rounded-3xl overflow-hidden border border-neutral-200/70 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                {/* Creator Image */}
                <div className="relative h-64 w-full overflow-hidden bg-neutral-200">
                  <img
                    src={creator.image}
                    alt={creator.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-[11px] font-medium text-white border border-white/15">
                    {creator.category}
                  </span>

                  {/* Rate Badge */}
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white text-[11px] font-bold text-neutral-900 shadow-sm">
                    {creator.rate}
                  </span>

                  {/* Name & Handle */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-lg font-bold truncate">
                        {creator.name}
                      </h3>
                      {creator.verified && (
                        <BadgeCheck className="w-4 h-4 text-[#ff4d79] shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center justify-between text-xs text-neutral-200 mt-0.5">
                      <span>{creator.handle}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {creator.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6">
                  <p className="text-sm text-neutral-600 leading-6 line-clamp-2">
                    {creator.bio}
                  </p>

                  {/* Stats Row */}
                  <div className="grid grid-cols-2 gap-3 mt-5">
                    <div className="bg-white rounded-2xl p-3 border border-neutral-200/60">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-500">
                        <Users className="w-3.5 h-3.5 text-[#ff4d79]" />
                        <span>Reach</span>
                      </div>
                      <p className="text-base font-bold text-neutral-900 mt-1">
                        {creator.reach}
                      </p>
                    </div>

                    <div className="bg-white rounded-2xl p-3 border border-neutral-200/60">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-500">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Engagement</span>
                      </div>
                      <p className="text-base font-bold text-neutral-900 mt-1">
                        {creator.engagement}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <Link
                  to="/contact"
                  state={{ bookedCreator: creator }}
                  onClick={() => onBookCreator && onBookCreator(creator)}
                  className="w-full bg-[#2c2c2c] hover:bg-[#ff4d79] text-white text-sm font-semibold py-3 rounded-full flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
                >
                  <span>Book {creator.name.split(" ")[0]}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurCreators;
