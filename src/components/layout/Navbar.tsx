import { NAV_ITEMS } from "../../constants/content";

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-1/2 -translate-x-1/2 z-50 w-max">
      <div className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2.5 md:px-8 border-x border-b border-white/5 flex items-center justify-center gap-3 sm:gap-6 md:gap-12 lg:gap-14 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            style={{ color: "rgba(225, 224, 204, 0.8)" }}
            className="text-[10px] sm:text-xs md:text-sm font-medium tracking-wide transition-colors duration-200 hover:!text-[#E1E0CC]"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
