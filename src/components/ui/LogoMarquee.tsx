import type { TechLogo } from "../../types";

interface LogoMarqueeProps {
  logos: TechLogo[];
  direction: "left" | "right";
  speed: string;
}

export default function LogoMarquee({ logos, direction, speed }: LogoMarqueeProps) {
  const animationClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  const renderGroup = (prefix: string) => (
    <div className="flex gap-8 pr-8 flex-shrink-0">
      {logos.map((logo) => (
        <div
          key={`${prefix}-${logo.id}`}
          className="flex items-center justify-center gap-3 px-6 py-3 bg-[#101010] rounded-xl border border-white/5 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-pointer select-none"
        >
          <img
            src={`https://cdn.simpleicons.org/${logo.logoUrl}/dedbc8`}
            alt={logo.name}
            className="w-5 h-5 object-contain"
            loading="eager"
          />
          <span className="text-sm font-medium tracking-wide text-[#E1E0CC]">
            {logo.name}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden w-full py-4 group/marquee">
      <div
        className={`flex w-max ${animationClass} group-hover/marquee:[animation-play-state:paused]`}
        style={{ animationDuration: speed }}
      >
        {renderGroup("g1")}
        {renderGroup("g2")}
      </div>
    </div>
  );
}
