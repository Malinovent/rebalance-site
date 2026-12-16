// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { wireMenu } from "./menu";

const html = `<header class="top"><button class="menu-btn" type="button" aria-expanded="false" hidden>Menu</button>
<nav><a href="#how">How</a></nav></header>`;

describe("wireMenu", () => {
  beforeEach(() => {
    document.body.innerHTML = html;
    wireMenu(document);
  });
  const header = () => document.querySelector<HTMLElement>(".top")!;
  const btn = () => document.querySelector<HTMLButtonElement>(".menu-btn")!;

  it("shows the button and folds the links", () => {
    expect(btn().hidden).toBe(false);
    expect(header().classList.contains("has-menu")).toBe(true);
    expect(header().classList.contains("open")).toBe(false);
  });
  it("opens and closes on click", () => {
    btn().click();
    expect(btn().getAttribute("aria-expanded")).toBe("true");
    expect(header().classList.contains("open")).toBe(true);
    btn().click();
    expect(btn().getAttribute("aria-expanded")).toBe("false");
  });
  it("closes when a link is followed or on Escape", () => {
    btn().click();
    document.querySelector<HTMLAnchorElement>("nav a")!.click();
    expect(header().classList.contains("open")).toBe(false);
    btn().click();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(header().classList.contains("open")).toBe(false);
  });
});
