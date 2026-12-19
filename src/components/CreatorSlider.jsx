import React, { useState } from "react";
import {
  Camera,
  PlayCircle,
  MapPin,
  TrendingUp,
  ArrowUpRight,
  X,
} from "lucide-react";

const creators = [
  {
    id: 1,
    name: "Kim Yev",
    niche: "Lifestyle, Fashion & Reels",
    price: "$65",
    followers: "17k",
    platform: "instagram",
    location: "Los Angeles, USA",
    engagement: "4.8%",
    bio: "Lifestyle & fashion storyteller creating aesthetic reels and brand lookbooks.",
    deliverables: "1 Instagram Reel + 2 Stories",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438813/ww.kimyev_1795720561_4039118084066469193_2461992448.mp4",
  },
  {
    id: 2,
    name: "Deepika UGC",
    niche: "UGC, Beauty & Lifestyle",
    price: "$95",
    followers: "28.5k",
    platform: "instagram",
    location: "Toronto, Canada",
    engagement: "5.4%",
    bio: "High-converting UGC creator crafting authentic product demos and lifestyle reels.",
    deliverables: "1 UGC Reel + Usage Rights",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438810/deepika.ugc.ca_1796954136_4049466084649113850_73156227253.mp4",
  },
  {
    id: 3,
    name: "Nadine Benjeddou",
    niche: "Fashion, Travel & Aesthetic",
    price: "$120",
    followers: "44k",
    platform: "instagram",
    location: "London, UK",
    engagement: "6.1%",
    bio: "Visual storyteller sharing curated outfits, travel moments, and daily routines.",
    deliverables: "1 Instagram Reel + 3 Stories",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438816/nadinebenjeddou__1796407580_4044881521499697951_11708861500.mp4",
  },
  {
    id: 4,
    name: "Deepika Studio",
    niche: "Skincare, Wellness & UGC",
    price: "$110",
    followers: "31.2k",
    platform: "instagram",
    location: "Vancouver, Canada",
    engagement: "5.8%",
    bio: "Clean, relatable video ads and unboxing reels tailored for modern DTC brands.",
    deliverables: "1 Edited Reel + Hook Variations",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438812/deepika.ugc.ca_1796610546_4046583401929673986_73156227253.mp4",
  },
  {
    id: 5,
    name: "Nadine Editorial",
    niche: "Style, Culture & Reels",
    price: "$130",
    followers: "46.8k",
    platform: "instagram",
    location: "Paris, France",
    engagement: "6.4%",
    bio: "Editorial-style short videos highlighting contemporary fashion and everyday luxury.",
    deliverables: "1 Reel + Permanent Collab Post",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438812/nadinebenjeddou__1795886435_4040510066860950585_11708861500.mp4",
  },
  {
    id: 6,
    name: "Nadine Social",
    niche: "Lifestyle, Trends & Video",
    price: "$115",
    followers: "42.5k",
    platform: "instagram",
    location: "Dubai, UAE",
    engagement: "5.9%",
    bio: "Trend-forward creator producing engaging short-form videos with strong retention.",
    deliverables: "1 Instagram Reel + 2 Stories",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438812/nadinebenjeddou__1794853605_4031845288714122403_11708861500.mp4",
  },
  {
    id: 7,
    name: "Disha",
    niche: "Lifestyle, Fashion & Creators",
    price: "$140",
    followers: "68k",
    platform: "youtube",
    location: "Mumbai, India",
    engagement: "6.7%",
    bio: "Energetic creator delivering expressive short videos, reviews, and brand stories.",
    deliverables: "1 Reel / Short + Story Tag",
    video:
      "https://res.cloudinary.com/ceouawlu/video/upload/v1797438811/ft_disha.___1797146582_4051081308364729873_40635153540.mp4",
  },
];

const CreatorSlider = ({ onBookCreator }) => {
  const [selectedCreator, setSelectedCreator] = useState(null);
  const slidingList = [...creators, ...creators];

  const handleBookClick = (creator) => {
    setSelectedCreator(null);
    if (onBookCreator) {
      onBookCreator(creator);
    }
  };

  return (
    <div className="w-full overflow-hidden pb-14">
      <div className="animate-infinite-scroll gap-5 px-4">
        {slidingList.map((creator, index) => (
          <div
            key={`${creator.id}-${index}`}
            onClick={() => setSelectedCreator(creator)}
            className="w-64 md:w-72 shrink-0 group cursor-pointer"
          >
            {/* Reel Video Card */}
            <div className="relative h-96 w-full rounded-2xl overflow-hidden bg-neutral-800 shadow-lg">
              <video
                src={creator.video}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Default Top-left Follower Pill */}
              <div className="absolute top-3 left-3 bg-black/55 backdrop-blur-md text-white text-xs font-medium px-2.5 py-1 rounded-md flex items-center gap-1.5 transition-opacity duration-300 group-hover:opacity-0">
                {creator.platform === "youtube" ? (
                  <PlayCircle className="w-3.5 h-3.5" />
                ) : (
                  <Camera className="w-3.5 h-3.5" />
                )}
                <span>{creator.followers}</span>
              </div>

              {/* Default Bottom Gradient Name & Price */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 transition-opacity duration-300 group-hover:opacity-0">
                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white truncate">
                      {creator.name}
                    </h3>
                    <p className="text-xs text-neutral-300 truncate">
                      {creator.niche}
                    </p>
                  </div>
                 
                </div>
              </div>

              {/* HOVER DETAILS PAGE OVERLAY */}
              <div className="absolute inset-0 bg-neutral-950/88 backdrop-blur-md p-5 flex flex-col justify-between opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-pink-400">
                      {creator.platform === "youtube" ? (
                        <PlayCircle className="w-3 h-3" />
                      ) : (
                        <Camera className="w-3 h-3" />
                      )}
                      {creator.followers} Followers
                    </span>
                
                  </div>

                  <h3 className="text-lg font-bold text-white mt-3 leading-snug">
                    {creator.name}
                  </h3>
                  <p className="text-xs text-pink-400 font-medium mt-0.5">
                    {creator.niche}
                  </p>

                  <p className="text-xs text-neutral-300 leading-relaxed mt-3 line-clamp-3">
                    {creator.bio}
                  </p>
                </div>

                <div className="space-y-2 border-t border-white/10 pt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                      Location
                    </span>
                    <span className="text-white font-medium">
                      {creator.location}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-400 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                      Engagement
                    </span>
                    <span className="text-emerald-400 font-semibold">
                      {creator.engagement}
                    </span>
                  </div>

                  <div className="bg-white/5 rounded-lg p-2 mt-2">
                    <p className="text-[10px] uppercase tracking-wider text-neutral-400">
                      Starting Package
                    </p>
                    <p className="text-xs text-white font-medium mt-0.5">
                      {creator.deliverables}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCreator(creator);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#ff4d79] to-[#f43f5e] text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-95 transition cursor-pointer"
                >
                  <span>View Full Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Full Profile Modal when clicked */}
      {selectedCreator && (
        <div
          onClick={() => setSelectedCreator(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#242424] border border-white/10 text-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl"
          >
            <div className="relative h-64 bg-black">
              <video
                src={selectedCreator.video}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedCreator(null)}
                className="absolute top-3 right-3 bg-black/60 hover:bg-black text-white p-2 rounded-full cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold">{selectedCreator.name}</h3>
                  <p className="text-xs text-pink-400 mt-0.5">
                    {selectedCreator.niche}
                  </p>
                </div>
                <span className="text-xl font-extrabold text-white">
                  {selectedCreator.price}
                </span>
              </div>

              <p className="text-sm text-neutral-300 mt-3 leading-relaxed">
                {selectedCreator.bio}
              </p>

              <div className="grid grid-cols-3 gap-2 my-4 text-center">
                <div className="bg-white/5 rounded-xl p-2.5">
                  <p className="text-[11px] text-neutral-400">Followers</p>
                  <p className="text-sm font-bold mt-0.5">
                    {selectedCreator.followers}
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-2.5">
                  <p className="text-[11px] text-neutral-400">Engagement</p>
                  <p className="text-sm font-bold text-emerald-400 mt-0.5">
                    {selectedCreator.engagement}
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-2.5">
                  <p className="text-[11px] text-neutral-400">Location</p>
                  <p className="text-xs font-semibold mt-1 truncate">
                    {selectedCreator.location}
                  </p>
                </div>
              </div>

              {/* Redirects to Brand Form with Creator Selected */}
              <button
                type="button"
                onClick={() => handleBookClick(selectedCreator)}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#ff4d79] to-[#f43f5e] text-sm font-semibold text-white hover:opacity-95 transition cursor-pointer"
              >
                Book {selectedCreator.name.split(" ")[0]} Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorSlider;
