import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";

const SkillsSection = () => {
  return (
    <SectionWrapper 
      id="skills" 
      // h-screen ko mobile par min-h-screen kiya aur pointer-events fix kiya
      className={cn(
        "w-full min-h-screen md:h-[150dvh] flex flex-col",
        "pointer-events-auto md:pointer-events-none" // Mobile par interaction on rakha
      )}
    >
      <div className="px-4 md:px-0">
        <SectionHeader 
          id='skills' 
          title="Tech Stack" 
          desc="(hint: press a key)" 
        />
      </div>

      {/* Yahan par aapka Canvas ya Icons wala component auto-render ho raha hoga 
          background se. Humne height fix kar di hai taaki wo mobile par katu na.
      */}
      
    </SectionWrapper>
  );
};

export default SkillsSection;