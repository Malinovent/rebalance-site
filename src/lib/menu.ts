/**
 * The header's Menu button on phones. The button ships hidden so the page works without
 * JavaScript (the links just wrap); this shows it and folds the links behind it. CSS decides
 * the width below which the button shows (see .top.has-menu in styles.css).
 */
export function wireMenu(doc: Document): void {
  const header = doc.querySelector<HTMLElement>(".top");
  const btn = doc.querySelector<HTMLButtonElement>(".menu-btn");
  if (!header || !btn) return;
  const set = (open: boolean) => {
    btn.setAttribute("aria-expanded", String(open));
    header.classList.toggle("open", open);
  };
  header.classList.add("has-menu");
  btn.hidden = false;
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  // A section link closes the menu on the way to its section.
  header.querySelectorAll("nav a").forEach((a) => a.addEventListener("click", () => set(false)));
  doc.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("open")) {
      set(false);
      btn.focus();
    }
  });
}
