import React, { useState } from "react";
import {
  Star,
  Sparkles,
  TrendingUp,
  Play,
  CheckCircle2,
  Award,
  Zap,
} from "lucide-react";

const featuredBrandReels = [
  {
    id: 1,
    brandName: "Kim Yev Studio",
    slogan: "Aesthetic storytelling that turns scrolls into style.",
    niche: "Lifestyle & Fashion",
    followers: "17k",
    engagement: "4.8%",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438813/ww.kimyev_1795720561_4039118084066469193_2461992448.mp4",
  },
  {
    id: 2,
    brandName: "Deepika UGC",
    slogan: "Authentic product demos built for high-converting DTC brands.",
    niche: "UGC & Beauty",
    followers: "28.5k",
    engagement: "5.4%",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438810/deepika.ugc.ca_1796954136_4049466084649113850_73156227253.mp4",
  },
  {
    id: 3,
    brandName: "Nadine Benjeddou",
    slogan: "Curated outfits, global travel & effortless visual luxury.",
    niche: "Fashion & Travel",
    followers: "44k",
    engagement: "6.1%",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438816/nadinebenjeddou__1796407580_4044881521499697951_11708861500.mp4",
  },
  {
    id: 4,
    brandName: "Deepika Studio",
    slogan: "Scroll-stopping hooks & clean skincare unboxings that sell.",
    niche: "Skincare & Wellness",
    followers: "31.2k",
    engagement: "5.8%",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438812/deepika.ugc.ca_1796610546_4046583401929673986_73156227253.mp4",
  },
  {
    id: 5,
    brandName: "Nadine Editorial",
    slogan: "Modern culture captured in crisp, editorial-grade frames.",
    niche: "Style & Culture",
    followers: "46.8k",
    engagement: "6.4%",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438812/nadinebenjeddou__1795886435_4040510066860950585_11708861500.mp4",
  },
  {
    id: 6,
    brandName: "Nadine Social",
    slogan: "Trend-first short videos engineered for maximum retention.",
    niche: "Lifestyle & Trends",
    followers: "42.5k",
    engagement: "5.9%",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438812/nadinebenjeddou__1794853605_4031845288714122403_11708861500.mp4",
  },
  {
    id: 7,
    brandName: "Disha Collective",
    slogan: "High-energy brand stories & honest reviews Gen-Z trusts.",
    niche: "Fashion & Creators",
    followers: "68k",
    engagement: "6.7%",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438811/ft_disha.___1797146582_4051081308364729873_40635153540.mp4",
  },
];

const brandReviews = [
  {
    brand: "Kim Yev Studio",
    quote: "Delivered aesthetic lookbook reels that doubled our campaign CTR!",
  },
  {
    brand: "Deepika UGC",
    quote:
      "Best UGC hook variations we've tested all quarter—super fast turnaround.",
  },
  {
    brand: "Nadine Editorial",
    quote: "Luxury visuals and effortless storytelling. 100% recommend.",
  },
  {
    brand: "Disha Collective",
    quote: "Massive engagement spike within 24 hours of going live!",
  },
];

const TrustedStats = () => {
  const [activeBrand, setActiveBrand] = useState(featuredBrandReels[0]);

  return (
    <section className="w-full min-h-screen bg-white flex flex-col justify-center py-12 px-4 sm:px-8 lg:px-14">
      <div className="max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#ff4d79]" />
            <span>Creator-Led Brands &amp; Scale</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight leading-tight">
            Trusted by Brands Running Creator Programs at Scale.
          </h2>
        </div>

        {/* CREATIVE MULTI-CARD BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* ROW 1 - CARD 1 (Col 1-5): Interactive Live Reel Spotlight Card */}
          <div className="md:col-span-5 bg-[#2c2c2c] text-white rounded-3xl p-5 flex items-center gap-4 shadow-sm relative overflow-hidden">
            {/* Mini Live Video Preview */}
            <div className="w-24 sm:w-28 h-36 rounded-2xl overflow-hidden bg-black shrink-0 relative border border-white/10">
              <video
                key={activeBrand.video}
                src={activeBrand.video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1.5 left-1.5 bg-black/70 backdrop-blur-xs text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                <Play className="w-2.5 h-2.5 fill-pink-500 text-pink-500" />
                Live
              </span>
            </div>

            {/* Active Brand Slogan & Stats */}
            <div className="min-w-0 flex-1">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#ff4d79]">
                Featured Brand Partner
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white truncate mt-0.5">
                {activeBrand.brandName}
              </h3>
              <p className="text-xs text-neutral-300 italic mt-1 line-clamp-2 leading-relaxed">
                &ldquo;{activeBrand.slogan}&rdquo;
              </p>

              <div className="flex items-center gap-3 mt-3 pt-2.5 border-t border-white/10 text-xs">
                <div>
                  <span className="text-neutral-400 block text-[10px]">
                    Reach
                  </span>
                  <span className="font-bold text-white">
                    {activeBrand.followers}
                  </span>
                </div>
                <div>
                  <span className="text-neutral-400 block text-[10px]">
                    Engagement
                  </span>
                  <span className="font-bold text-emerald-400">
                    {activeBrand.engagement}
                  </span>
                </div>
                <div className="ml-auto">
                  <span className="px-2 py-1 rounded-lg bg-white/10 text-[10px] font-medium text-neutral-200">
                    {activeBrand.niche}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 1 - CARD 2 (Col 6-8): 1.4m+ Creators Stat */}
          <div className="md:col-span-3 bg-[#f5f5f5] hover:bg-neutral-200/70 transition rounded-3xl p-6 flex flex-col justify-between">
            <div className="w-9 h-9 rounded-2xl bg-white flex items-center justify-center shadow-2xs">
              <Award className="w-4 h-4 text-[#ff4d79]" />
            </div>
            <div className="mt-4">
              <div className="text-3xl lg:text-4xl font-extrabold text-neutral-900 tracking-tight">
                1,000+
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 font-medium mt-1">
                Creators on Platform
              </p>
            </div>
          </div>

          {/* ROW 1 - CARD 3 (Col 9-12): 570,000+ Brands Registered */}
          <div className="md:col-span-4 bg-[#f5f5f5] hover:bg-neutral-200/70 transition rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-500">
                Global Network
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                <TrendingUp className="w-3 h-3" /> +34% YoY
              </span>
            </div>
            <div className="mt-4">
              <div className="text-3xl lg:text-4xl font-extrabold text-neutral-900 tracking-tight">
                500+
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 font-medium mt-1">
                Brands Registered &amp; Scaling
              </p>
            </div>
          </div>

          {/* ROW 2: 7 INTERACTIVE MINI BRAND & SLOGAN CARDS (Click/Hover to preview in Spotlight) */}
          <div className="md:col-span-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {featuredBrandReels.map((brand) => {
              const isSelected = activeBrand.id === brand.id;
              return (
                <div
                  key={brand.id}
                  onMouseEnter={() => setActiveBrand(brand)}
                  onClick={() => setActiveBrand(brand)}
                  className={`rounded-2xl p-3 cursor-pointer transition-all duration-300 border flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#2c2c2c] text-white border-[#ff4d79] shadow-md -translate-y-1"
                      : "bg-[#f5f5f5] text-neutral-900 border-transparent hover:border-neutral-300 hover:bg-neutral-100"
                  }`}
                >
                  {/* Mini Video Thumbnail + Badge */}
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl overflow-hidden bg-neutral-800 shrink-0 relative">
                      <video
                        src={brand.video}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold truncate">
                        {brand.brandName}
                      </h4>
                      <span
                        className={`text-[10px] font-medium block truncate ${
                          isSelected ? "text-pink-400" : "text-neutral-500"
                        }`}
                      >
                        {brand.followers} • {brand.engagement}
                      </span>
                    </div>
                  </div>

                  {/* Brand Slogan */}
                  <p
                    className={`text-[11px] leading-snug mt-2.5 line-clamp-2 ${
                      isSelected ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    &ldquo;{brand.slogan}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>

          {/* ROW 3 - CARD 4 (Col 1-4): 100,000+ Content Delivered */}
          <div className="md:col-span-4 bg-[#f5f5f5] rounded-3xl p-6 flex flex-col justify-between min-h-[190px]">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
              <Zap className="w-4 h-4 text-[#ff4d79]" />
              <span>Fast Turnaround</span>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-extrabold text-neutral-900 tracking-tight">
                1,000+
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 font-medium mt-1">
                Pieces of Reel &amp; UGC Content Delivered
              </p>
            </div>
          </div>

          {/* ROW 3 - CARD 5 (Col 5-12): 48,000+ Reviews + Tilted Brand Slogan Cards */}
          <div className="md:col-span-8 bg-[#f5f5f5] rounded-3xl p-6 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between min-h-[190px]">
            <div className="text-center sm:text-left sm:pl-2 z-10 mb-5 sm:mb-0">
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Campaigns</span>
              </div>
              <div className="text-3xl lg:text-4xl font-extrabold text-neutral-900 tracking-tight">
                We Are Counting Every Second
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 font-medium mt-1">
                5-star Reviews from Active Brands
              </p>
            </div>

            {/* Tilted Dark Mini Review Cards */}
            <div className="w-full sm:w-[56%] grid grid-cols-1 sm:grid-cols-2 gap-2.5 transform -rotate-3 select-none">
              {brandReviews.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#262626] text-white p-3 rounded-2xl shadow-sm border border-white/5 hover:rotate-0 transition"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-pink-400 truncate">
                      {item.brand}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] leading-snug text-neutral-300 mt-1 line-clamp-2">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedStats;
