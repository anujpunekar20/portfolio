import { useEffect, useState } from "react";
import type { SectionId } from "./scroll";

export const SECTION_IDS: SectionId[] = [
  "home",
  "work",
  "projects",
  "about",
  "contact",
];

// The section crossing a line a third of the way down the scroll area, plus how
// far down the page is scrolled, from 0 to 1. The line sits above the middle so
// jumping to a short section (About) doesn't report the one after it. Contact is
// too short to reach the line, so it counts once scrolled to the bottom.
export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // The page scrolls inside the sections' parent (`.scrollArea`), not the window.
    const scrollArea = document.getElementById("home")?.parentElement;
    if (!scrollArea) return;

    function updateActiveSection() {
      if (!scrollArea) return;
      const scrollable = scrollArea.scrollHeight - scrollArea.clientHeight;
      setProgress(scrollable > 0 ? scrollArea.scrollTop / scrollable : 1);
      if (scrollArea.scrollTop >= scrollable - 1) {
        setActiveSection("contact");
        return;
      }
      const readingLine =
        scrollArea.getBoundingClientRect().top + scrollArea.clientHeight / 3;
      let current: SectionId = "home";
      for (const id of SECTION_IDS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= readingLine) current = id;
      }
      setActiveSection(current);
    }

    updateActiveSection();
    scrollArea.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });
    return () => scrollArea.removeEventListener("scroll", updateActiveSection);
  }, []);

  return { activeSection, progress };
}
