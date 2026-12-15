export type SectionId = "home" | "work" | "projects" | "about" | "contact";

export function scrollToId(id: SectionId) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function scrollToSection(event: React.MouseEvent, id: SectionId) {
  event.preventDefault();
  scrollToId(id);
}
