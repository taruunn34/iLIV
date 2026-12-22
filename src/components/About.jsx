import React from "react";
import {
  ArrowUpRight,
  Sparkles,
  Users,
  Video,
  TrendingUp,
  HeartHandshake,
  Target,
  Lightbulb,
  Globe2,
  CheckCircle2,
  Zap,
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: HeartHandshake,
      title: "Authentic Connections",
      description:
        "We believe the best collaborations begin with genuine connections between brands and creators.",
    },
    {
      icon: Lightbulb,
      title: "Creative Freedom",
      description:
        "Great ideas come from creativity. We encourage creators to bring their unique perspectives.",
    },
    {
      icon: Target,
      title: "Meaningful Results",
      description:
        "Every collaboration should have a purpose, create value and deliver meaningful outcomes.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: Users,
      title: "Discover",
      description:
        "Explore a network of creators and find the right match for your brand.",
    },
    {
      number: "02",
      icon: Video,
      title: "Collaborate",
      description:
        "Connect, share ideas and bring creative campaigns and content to life.",
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Grow",
      description:
        "Build lasting partnerships and create opportunities for continuous growth.",
    },
  ];

  return (
    <section
      id="about"
      className="w-full bg-white text-neutral-900 overflow-hidden py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-14">
        {/* ABOUT HERO */}
        <div>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-700">
              <Sparkles size={13} className="text-[#ff4d79]" />
              GET TO KNOW US
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] mt-5">
              We Connect Creativity.
              <span className="block text-[#ff4d79]">
                We Create Possibilities.
              </span>
            </h1>

            <p className="text-neutral-500 text-sm sm:text-base leading-7 max-w-2xl mx-auto mt-4">
              iLIV brings brands and digital creators together to transform
              creative ideas into authentic content, meaningful collaborations
              iLIV brings brands and digital creators together to transform
              creative ideas into authentic content, meaningful collaborations
              iLIV brings brands and digital creators together to transform
              creative ideas into authentic content, meaningful collaborations
              iLIV brings brands and digital creators together to transform
              creative ideas into authentic content, meaningful collaborations
              iLIV brings brands and digital creators together to transform
              creative ideas into authentic content, meaningful collaborations
              iLIV brings brands and digital creators together to transform
              creative ideas into authentic content, meaningful collaborations
              iLIV brings brands and digital creators together to transform
              creative ideas into authentic content, meaningful collaborations
              iLIV brings brands and digital creators together to transform
              creative ideas into authentic content, meaningful collaborations
              iLIV brings brands and digital creators together to transform
              creative ideas into authentic content, meaningful collaborations
              and new opportunities.
            </p>
          </div>

          {/* BRAND STORY */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mt-10">
            <div className="bg-[#2c2c2c] text-white rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[340px]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                  OUR STORY
                </span>

                <h2 className="text-2xl sm:text-3xl font-bold leading-tight mt-4">
                  A Better Way to
                  <span className="text-[#ff4d79]"> Create Together.</span>
                </h2>

                <p className="text-neutral-300 text-sm leading-7 mt-4">
                  The creator economy is changing how brands communicate with
                  people. Authentic stories, relatable experiences and creative
                  voices are becoming more important than ever.
                </p>

                <p className="text-neutral-300 text-sm leading-7 mt-3">
                  iLIV aims to make these connections easier by bringing brands
                  and creators into one collaborative ecosystem.
                </p>
              </div>

              <div className="flex items-center gap-3 border-t border-white/10 pt-5 mt-6">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                  <HeartHandshake size={18} className="text-[#ff4d79]" />
                </div>
                <span className="text-xs sm:text-sm font-medium">
                  Built around people and creativity.
                </span>
              </div>
            </div>

            {/* CREATOR VISUAL */}
            <div className="relative rounded-3xl overflow-hidden bg-neutral-100 min-h-[340px]">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
                alt="Creative team collaborating"
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                <span className="text-[11px] font-semibold tracking-widest uppercase text-pink-300">
                  THE CREATOR ECONOMY
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold mt-2 leading-tight">
                  Different Voices.
                  <br />
                  One Creative Community.
                </h3>

                <p className="text-xs sm:text-sm text-neutral-200 mt-2.5 max-w-md leading-6">
                  Bringing creative talent and ambitious brands closer through
                  collaboration.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* WHO WE SERVE */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
              ONE PLATFORM, TWO SIDES
            </span>

            <h2 className="text-2xl sm:text-4xl font-bold mt-2.5 tracking-tight">
              Made for Both.
              <span className="text-[#ff4d79]"> Built Together.</span>
            </h2>

            <p className="text-neutral-500 mt-3 leading-7 text-sm">
              Whether you&apos;re building a brand or building your creator
              career, iLIV helps bring opportunities closer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-[#f5f5f5] rounded-3xl p-6 sm:p-8">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center">
                <Globe2 size={22} className="text-[#ff4d79]" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mt-5">For Brands</h3>

              <p className="text-neutral-500 leading-7 text-sm mt-2.5">
                Find creators who understand your audience, produce authentic
                content and help bring your marketing ideas to life.
              </p>

              <ul className="mt-5 space-y-3">
                {[
                  "Discover relevant creators",
                  "Launch creator-led campaigns",
                  "Access authentic UGC content",
                  "Build long-term partnerships",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#ff4d79] shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#2c2c2c] text-white rounded-3xl p-6 sm:p-8">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                <Video size={22} className="text-[#ff4d79]" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mt-5">
                For Creators
              </h3>

              <p className="text-neutral-300 leading-7 text-sm mt-2.5">
                Showcase your creativity, connect with brands and discover
                opportunities to turn your content skills into collaborations.
              </p>

              <ul className="mt-5 space-y-3">
                {[
                  "Showcase your creator profile",
                  "Discover brand opportunities",
                  "Collaborate with businesses",
                  "Grow your creator journey",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#ff4d79] shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* MISSION AND VISION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <div className="border border-neutral-200 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#ff4d79]">
              <Target size={18} />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase">
                OUR MISSION
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold mt-4 leading-tight">
              Making brand and creator
              <span className="text-neutral-400">
                {" "}
                collaborations effortless.
              </span>
            </h3>

            <p className="text-neutral-500 leading-7 text-sm mt-4">
              Our mission is to simplify the way brands and creators connect,
              collaborate and create value together.
            </p>
          </div>

          <div className="bg-[#f5f5f5] rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#ff4d79]">
              <Sparkles size={18} />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase">
                OUR VISION
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold mt-4 leading-tight">
              A world where every
              <span className="text-neutral-400">
                {" "}
                creative connection matters.
              </span>
            </h3>

            <p className="text-neutral-500 leading-7 text-sm mt-4">
              We envision a creator ecosystem where talent meets opportunity and
              great ideas have the platform to grow.
            </p>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div>
          <div className="mb-7">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-400">
              HOW WE MAKE IT HAPPEN
            </span>

            <h2 className="text-2xl sm:text-4xl font-bold mt-2 tracking-tight">
              From Connection to
              <span className="text-[#ff4d79]"> Collaboration.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="bg-[#f5f5f5] rounded-3xl p-6 hover:-translate-y-0.5 transition duration-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neutral-400 font-bold">
                      {step.number}
                    </span>

                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                      <Icon size={20} className="text-[#ff4d79]" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mt-6">{step.title}</h3>

                  <p className="text-sm text-neutral-500 leading-6 mt-2.5">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* OUR VALUES */}
        <div className="bg-[#2c2c2c] rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="max-w-2xl mb-8">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-400">
              WHAT DRIVES US
            </span>

            <h2 className="text-2xl sm:text-4xl text-white font-bold mt-3">
              More Than Business.
              <span className="text-[#ff4d79]"> It&apos;s About Connection.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div key={value.title}>
                  <Icon size={22} className="text-[#ff4d79]" />

                  <h3 className="text-lg font-bold text-white mt-4">
                    {value.title}
                  </h3>

                  <p className="text-sm text-neutral-400 leading-6 mt-2">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FINAL CTA */}
        <div className="text-center py-10 sm:py-14 px-4 bg-[#f5f5f5] rounded-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            <Zap size={14} className="text-[#ff4d79]" />
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold mt-4 tracking-tight leading-tight">
            Let&apos;s Make Something
            <span className="block text-[#ff4d79]">Worth Creating.</span>
          </h2>

          <p className="text-neutral-500 max-w-xl mx-auto leading-7 mt-4 text-sm sm:text-base">
            Great things happen when the right people connect. Join the iLIV
            ecosystem and start your next collaboration.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-6 bg-[#ff4d79] hover:bg-[#f02e65] text-white rounded-full px-7 py-3.5 text-sm font-semibold transition-all"
          >
            Let&apos;s Connect
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
