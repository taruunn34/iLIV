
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
    "id": 1,
    "name": "Krishna Gogoi",
    "category": "Beauty, Lifestyle, UGC",
    "location": "Assam, India",
    "reach": "65.9K+",
    "engagement": "1.5K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798024822/naina.g82.jpg",
    "verified": false
  },
  {
    "id": 2,
    "name": "Ruchir Teltumde",
    "category": "Fashion, Lifestyle, Entertainment",
    "location": "India",
    "reach": "3K+",
    "engagement": "2.4K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798026058/ruchirteltumde_.jpg",
    "verified": false
  },
  {
    "id": 3,
    "name": "Priyanka Saha",
    "category": "Lifestyle, Influencer",
    "location": "Chennai, India",
    "reach": "28.6K+",
    "engagement": "3.2K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798027206/p.r.r.i.y.a.n.ka..webp",
    "verified": false
  },
  {
    "id": 4,
    "name": "Ishita Gupta",
    "category": "Beauty, Skincare, Wellness, Fitness, Lifestyle",
    "location": "India",
    "reach": "23.3K+",
    "engagement": "1.8K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798027296/livewithishita.jpg",
    "verified": false
  },
  {
    "id": 5,
    "name": "Zainab Boriyawala",
    "category": "Motherhood, Parenting, Lifestyle",
    "location": "Dubai, UAE",
    "reach": "75.9K+",
    "engagement": "1.4K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798027351/castlewavemum.jpg",
    "verified": false
  },
  {
    "id": 6,
    "name": "Prerna L",
    "category": "Travel, Lifestyle, UGC",
    "location": "India",
    "reach": "69.7K+",
    "engagement": "7K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798028208/prernuh_.jpg",
    "verified": false
  },
  {
    "id": 7,
    "name": "Esha Daman",
    "category": "Fashion, Makeup, Product Reviews",
    "location": "India",
    "reach": "9.4K+",
    "engagement": "7.6K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798028355/barelyalive0.jpg",
    "verified": false
  },
  {
    "id": 8,
    "name": "Kathryn wood",
    "category": "Fitness, Wellness, Lifestyle",
    "location": "India",
    "reach": "43.7K+",
    "engagement": "500+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798028453/hotmomlifts.jpg",
    "verified": false
  },
  {
    "id": 9,
    "name": "Shreya narang",
    "category": "Lifestyle, Fashion, Beauty, Entertainment",
    "location": "India",
    "reach": "3.5K+",
    "engagement": "600+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798028504/s.nrg_.jpg",
    "verified": false
  },
  {
    "id": 10,
    "name": "Siddhi Ghaisas",
    "category": "Acting, Modeling, UGC",
    "location": "Mumbai, India",
    "reach": "22.8K+",
    "engagement": "3K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798028566/siddhighaisas.jpg",
    "verified": false
  },
  {
    "id": 11,
    "name": "Sampada Rokade",
    "category": "Tech, UGC",
    "location": "India",
    "reach": "52.2K+",
    "engagement": "7.8K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798028717/sam_ugccreator01.jpg",
    "verified": false
  },
  {
    "id": 12,
    "name": "Tushi Banik",
    "category": "Skincare, Beauty, Fashion, Lifestyle",
    "location": "India",
    "reach": "3.2K+",
    "engagement": "1.8K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798028806/tushii_banik.jpg",
    "verified": false
  },
  {
    "id": 13,
    "name": "Anshika Tiwari",
    "category": "Fashion, Lifestyle, UGC, Beauty",
    "location": "India",
    "reach": "20.8K+",
    "engagement": "7K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798028870/theanshikatiwari.jpg",
    "verified": false
  },
  {
    "id": 14,
    "name": "Srishti goyal",
    "category": "Fashion, Lifestyle",
    "location": "India",
    "reach": "43.4K+",
    "engagement": "2.9K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798028962/thatsrishtea.jpg",
    "verified": false
  },
  {
    "id": 15,
    "name": "Shweta Bharati",
    "category": "Lifestyle, Fashion, Beauty",
    "location": "India",
    "reach": "46.4K+",
    "engagement": "7.6K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029048/softluna_28.jpg",
    "verified": false
  },
  {
    "id": 16,
    "name": "Tejaswini B K",
    "category": "Lifestyle, Entertainment",
    "location": "India",
    "reach": "28.9K+",
    "engagement": "100+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029115/teju__.29.jpg",
    "verified": false
  },
  {
    "id": 17,
    "name": "Nishtha Bajaj",
    "category": "Beauty, Makeup, Skincare, Fashion, Lifestyle, Food",
    "location": "India",
    "reach": "78.2K+",
    "engagement": "2.1K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029230/its_nishh.7.webp",
    "verified": false
  },
  {
    "id": 18,
    "name": "Alfisha",
    "category": "UGC, Product Content",
    "location": "India",
    "reach": "71.9K+",
    "engagement": "5.5K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029290/ugc._.vibes.jpg",
    "verified": false
  },
  {
    "id": 19,
    "name": "Rini Kundu",
    "category": "Beauty, Fashion, Lifestyle, UGC, Voiceover",
    "location": "West Bengal, India",
    "reach": "35.3K+",
    "engagement": "3.6K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029491/chaikimalaiii.webp",
    "verified": false
  },
  {
    "id": 20,
    "name": "Tanya baghel",
    "category": "Medical, Lifestyle",
    "location": "India",
    "reach": "16.4K+",
    "engagement": "2.8K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029579/tanyabaghelofficial.jpg",
    "verified": false
  },
  {
    "id": 21,
    "name": "Riya Chawhan",
    "category": "Lifestyle, Skincare, Haircare, Beauty, Entertainment, Fashion",
    "location": "India",
    "reach": "98.5K+",
    "engagement": "4.4K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029669/riyachawhann.jpg",
    "verified": false
  },
  {
    "id": 22,
    "name": "kritika sharma",
    "category": "Lifestyle, Makeup, Skincare",
    "location": "India",
    "reach": "10.9K+",
    "engagement": "1.2K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029727/kirtiiiiii_x.jpg",
    "verified": false
  },
  {
    "id": 23,
    "name": "Yuvkshi Patil",
    "category": "Lifestyle, Fashion, Beauty, Travel",
    "location": "India",
    "reach": "39.4K+",
    "engagement": "1.3K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029790/yuvkshiipatil23.jpg",
    "verified": false
  },
  {
    "id": 24,
    "name": "Karuna Singh",
    "category": "Lifestyle, UGC, Beauty, Fashion",
    "location": "India",
    "reach": "37.2K+",
    "engagement": "4.5K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029839/karu.naaa__.jpg",
    "verified": false
  },
  {
    "id": 25,
    "name": "Alishbaa",
    "category": "Fashion, Outfit Content",
    "location": "India",
    "reach": "62.3K+",
    "engagement": "3.4K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029897/_7x_.jk.jpg",
    "verified": false
  },
  {
    "id": 26,
    "name": "Akshita",
    "category": "Fashion, Makeup",
    "location": "India",
    "reach": "83.1K+",
    "engagement": "600+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798029948/akshitadhamija_.jpg",
    "verified": false
  },
  {
    "id": 27,
    "name": "Nitika kumari",
    "category": "Lifestyle, Fashion, Beauty, Skincare",
    "location": "India",
    "reach": "75.2K+",
    "engagement": "5.9K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798030032/nitikaa.____.jpg",
    "verified": false
  },
  {
    "id": 28,
    "name": "Kim Smith",
    "category": "Product Reviews",
    "location": "India",
    "reach": "55.4K+",
    "engagement": "1.6K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798030078/kimmer1999.jpg",
    "verified": false
  },
  {
    "id": 29,
    "name": "Triyanto Wibowo",
    "category": "AI Creator",
    "location": "India",
    "reach": "94.9K+",
    "engagement": "4.9K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798030269/triyanto.wibowo1986.jpg",
    "verified": false
  },
  {
    "id": 30,
    "name": "Anu Adhikari",
    "category": "UGC, Collaborations",
    "location": "India",
    "reach": "8.5K+",
    "engagement": "7.1K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798030315/anucare8.jpg",
    "verified": false
  },
  {
    "id": 31,
    "name": "Chong Xin Zhen",
    "category": "Lifestyle, Beauty, Fashion, UGC",
    "location": "Malaysia",
    "reach": "30.5K+",
    "engagement": "4.7K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798030394/chongxinzhen.jpg",
    "verified": false
  },
  {
    "id": 32,
    "name": "Khushbu Panth",
    "category": "Lifestyle, Fashion, UGC",
    "location": "India",
    "reach": "59.6K+",
    "engagement": "2.5K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798030473/khushi_bornsindhi.jpg",
    "verified": false
  },
  {
    "id": 33,
    "name": "Pallavi Shelke",
    "category": "Travel, UGC",
    "location": "Pune, India",
    "reach": "72.6K+",
    "engagement": "900+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798030562/travel_with_oro.jpg",
    "verified": false
  },
  {
    "id": 34,
    "name": "Pranjali Korgaonkar",
    "category": "Content Strategist |Modelling | Writer - Personal Reflections| Travel | ",
    "location": " India",
    "reach": "5.1K+",
    "engagement": "4.3K+",
    "image": "https://res.cloudinary.com/ceouawlu/image/upload/v1798030927/pranjali0805.jpg",
    "verified": false
  }
]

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
