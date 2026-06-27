import { EXPERIENCE_CONTENT } from "../../constants/content";
import WordsPullUpMultiStyle from "../animations/WordsPullUpMultiStyle";
import ExperienceCard from "../ui/ExperienceCard";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-transparent relative py-20 md:py-32 flex flex-col justify-center"
    >

      {/* Header */}
      <div className="text-center mb-16 sm:mb-20 px-4 relative z-10 flex flex-col items-center">
        {/* Small Label */}
        <span className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-4 block">
          {EXPERIENCE_CONTENT.label}
        </span>

        {/* Main Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight tracking-tight flex flex-col items-center">
          <WordsPullUpMultiStyle
            segments={[{ text: EXPERIENCE_CONTENT.headerLine1, className: "text-[#E1E0CC]" }]}
          />
          <WordsPullUpMultiStyle
            segments={[{ text: EXPERIENCE_CONTENT.headerLine2, className: "text-gray-500 font-light" }]}
            className="mt-2 block"
            delayOffset={0.3}
          />
        </h2>
      </div>

      {/* Stacking Cards Container */}
      <div className="relative w-full z-10 flex flex-col items-center max-w-7xl mx-auto px-4 md:px-6">
        {EXPERIENCE_CONTENT.items.map((item, index) => {
          const isLast = index === EXPERIENCE_CONTENT.items.length - 1;
          return (
            <ExperienceCard
              key={item.id}
              data={item}
              index={index}
              isLast={isLast}
            />
          );
        })}
      </div>
    </section>
  );
}
