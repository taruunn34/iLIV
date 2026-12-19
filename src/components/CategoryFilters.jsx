import React from "react";
import { Mail, User, Users, ArrowUpRight } from "lucide-react";

const InstagramIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const ThreadsIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M19 12a7 7 0 1 0-3.17 5.86" />
    <path d="M12 8.5c-2 0-3.5 1.3-3.5 3.5s1.5 3.5 3.5 3.5c1.8 0 3-1 3.2-2.6.2-1.8-.9-3.1-2.5-3.4-1.6-.3-3.2.5-3.7 1.8" />
    <path d="M15.5 12c0 2.8 1.5 4.2 3.2 4.2 1.8 0 2.8-1.5 2.8-4.2" />
  </svg>
);

const FacebookIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const navButtons = [
  { label: "Get In Touch", icon: Mail, href: "#contact", primary: true },
  { label: "Who I'm", icon: User, href: "#about", primary: false },
  { label: "Our Creators", icon: Users, href: "/ourcreator", primary: false },
];

const socialButtons = [
  {
    label: "Instagram",
    icon: InstagramIcon,
    href: "https://www.instagram.com/__aistack/reels/?__pwa=1",
  },
  {
    label: "Threads",
    icon: ThreadsIcon,
    href: "https://www.threads.com/@__aistack",
  },
  {
    label: "Facebook",
    icon: FacebookIcon,
    href: "https://www.facebook.com/profile.php?id=61593844767040",
  },
];

const CategoryFilters = () => {
  const handleNavClick = (e, href) => {
    if (!href.startsWith("#")) return;

    e.preventDefault();
    const targetId = href.slice(1);
    const element = document.getElementById(targetId);

    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-3 pb-5 sm:pb-6 flex justify-center">
      <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 bg-white/[0.06] backdrop-blur-md border border-white/10 px-2 py-1.5 rounded-2xl sm:rounded-full">
        {navButtons.map(({ label, icon: Icon, href, primary }) => (
          <a
            key={label}
            href={href}
            onClick={(e) => handleNavClick(e, href)}
            className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              primary
                ? "bg-gradient-to-r from-[#ff4d79] to-[#f43f5e] text-white hover:opacity-95"
                : "bg-white/10 text-white border border-white/10 hover:bg-white hover:text-neutral-900"
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span>{label}</span>
            {primary && (
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </a>
        ))}

        <span className="hidden md:inline-block h-4 w-px bg-white/15 mx-0.5" />

        {socialButtons.map(({ label, icon: Icon, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={label}
            aria-label={label}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-neutral-300 bg-white/[0.04] border border-white/10 hover:bg-white/15 hover:text-white transition cursor-pointer"
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{label}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilters;
