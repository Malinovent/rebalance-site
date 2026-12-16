import { CONFIG } from "../config";
import { fill, strings } from "../i18n";
import type { Lang } from "../lib/lang";
import { esc, renderFooter, renderHeader } from "./chrome";

export { esc };

/**
 * The landing page <body> content for one language, rendered at build time (see vite.config.ts),
 * so the page works and reads fine without JavaScript. src/main.ts adds behaviour on top.
 */
export function renderLanding(lang: Lang): string {
  const s = strings(lang);
  const t = (x: string) => esc(fill(x, lang));
  const other: Lang = lang === "fr" ? "en" : "fr";
  const p = s.paths;

  const bars = `
        <dl class="bars" aria-label="${t(s.how.illustrationLabel)}">
          <div class="bar rest"><dt>${t(s.how.areas.rest)}</dt><dd><span class="track"><span class="fill" style="width:55%"></span><span class="mark" style="left:80%"></span></span></dd></div>
          <div class="bar work"><dt>${t(s.how.areas.work)}</dt><dd><span class="track"><span class="fill" style="width:76%"></span><span class="mark" style="left:80%"></span></span></dd></div>
          <div class="bar projects"><dt>${t(s.how.areas.projects)}</dt><dd><span class="track"><span class="range" style="left:40%;width:40%"></span><span class="fill" style="width:60%"></span></span></dd></div>
        </dl>`;
  const grid = `
        <div class="mini-grid" aria-hidden="true">
          <span class="col"><i class="blk work" style="top:8%;height:28%"></i><i class="blk rest" style="top:76%;height:16%"></i></span>
          <span class="col"><i class="blk work" style="top:6%;height:16%"></i><i class="blk empty" style="top:28%;height:22%"></i><i class="blk people" style="top:60%;height:22%"></i></span>
          <span class="col"><i class="blk done work" style="top:8%;height:34%"></i><i class="blk rest" style="top:76%;height:16%"></i></span>
          <span class="col"><i class="blk work" style="top:6%;height:14%"></i><i class="blk done people" style="top:44%;height:24%"></i></span>
          <span class="col"><i class="blk work" style="top:8%;height:28%"></i><i class="blk rest" style="top:52%;height:30%"></i></span>
        </div>`;
  const balance = `
        <div class="balance-card">
          <p class="balance-title">${t(s.how.balanceTitle)}</p>
          <span class="track" aria-hidden="true"><span class="fill" style="width:70%"></span></span>
          <p class="balance-body">${t(s.how.balanceBody)}</p>
        </div>`;
  const extras = [bars, grid, balance];

  const steps = s.how.steps
    .map(
      (st, i) => `
      <li class="card step">
        <p class="eyebrow">${t(s.how.stepLabel)} ${i + 1}</p>
        <h3>${t(st.title)}</h3>
        <p>${t(st.body)}</p>${extras[i]}
      </li>`,
    )
    .join("");

  const finePrint = esc(fill(s.offer.finePrint, lang))
    .replace("{refundLink}", `<a href="${p.refunds}">${t(s.offer.refundLink)}</a>`)
    .replace("{lifetimeLink}", `<a href="${p.lifetime}">${t(s.offer.lifetimeLink)}</a>`);

  const faq = s.faq.items
    .map(
      (it) => `
      <div class="faq-item">
        <h3>${t(it.q)}</h3>
        <p>${t(it.a)}</p>
      </div>`,
    )
    .join("");

  return `
${renderHeader(lang, { onLanding: true, otherPath: `/${other}/` })}

  <main id="main">
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-text">
          <h1><span class="hl-a">${t(s.hero.headlineA)}</span><span class="hl-b">${t(s.hero.headlineB)}</span></h1>
          <p class="lead">${t(s.hero.subline)}</p>
          <div class="actions">
            <a class="btn btn-dark" href="#offer">${t(s.hero.buy)}</a>
            <a class="btn btn-light" href="${esc(CONFIG.appUrl)}">${t(s.hero.openApp)}</a>
          </div>
          <p class="small">${t(s.hero.note)}</p>
${renderMaker(lang)}
        </div>
${renderWeek(lang)}
      </div>
    </section>

    <section id="how" class="band" aria-labelledby="how-title">
      <div class="wrap">
        <h2 id="how-title">${t(s.how.title)}</h2>
        <p class="lead">${t(s.how.intro)}</p>
        <ol class="steps">${steps}
        </ol>
        <p class="phone-line">${t(s.how.phoneLine)}</p>
      </div>
    </section>

    <section id="offer" class="band" aria-labelledby="offer-title">
      <div class="wrap">
        <h2 id="offer-title">${t(s.offer.title)}</h2>
        <div class="offer-grid">
          <div class="card offer">
            <p class="eyebrow">${t(s.offer.eyebrow)}</p>
            <p class="price"><span class="amount">${t(s.offer.price)}</span> <span class="once">${t(s.offer.once)}</span></p>
            <ul class="bullets">${s.offer.bullets.map((b) => `<li>${t(b)}</li>`).join("")}</ul>
            <button type="button" class="btn btn-dark btn-block" data-checkout>${t(s.offer.buy)}</button>
            <p class="small">${finePrint}</p>
          </div>
          <div class="card access" id="access">
            <h3>${t(s.access.title)}</h3>
            <ol class="access-steps">${s.access.steps.map((st) => `<li>${t(st)}</li>`).join("")}</ol>
            <a class="btn btn-light btn-block" href="${esc(CONFIG.appUrl)}">${t(s.access.openApp)}</a>
            <p class="small">${t(s.access.note)}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" class="band" aria-labelledby="faq-title">
      <div class="wrap">
        <h2 id="faq-title">${t(s.faq.title)}</h2>
        <div class="faq-grid">${faq}
        </div>
      </div>
    </section>
  </main>

${renderFooter(lang)}`;
}

/**
 * "Made by JP in Montreal." plus, once JP fills them in CONFIG.maker, his photo and one line on why
 * he built it. Until then neither shows, so visitors never see a placeholder.
 */
function renderMaker(lang: Lang): string {
  const s = strings(lang);
  const why = CONFIG.maker.why[lang];
  const photo = CONFIG.maker.photo
    ? `<img class="maker-photo" src="${esc(CONFIG.maker.photo)}" alt="" width="56" height="56">`
    : "";
  return `          <p class="maker">${photo}<span><strong>${esc(fill(s.hero.maker, lang))}</strong>${why ? ` ${esc(why)}` : ""}</span></p>`;
}

type Area = "rest" | "people" | "work" | "exercise";
/** One block: area, start and end hour (the drawn day runs 8 to 22). */
type Block = [Area, number, number];
const DAY_START = 8;
const DAY_HOURS = 14;
const weekday = (...extra: Block[]): Block[] => [["work", 9, 12], ["work", 13, 16.5], ["rest", 21, 22], ...extra];
/** The sample week from the wireframe, Monday first. Saturday afternoon (12 to 18) stays open. */
const SAMPLE_WEEK: Block[][] = [
  weekday(),
  weekday(["exercise", 17.5, 18.5]),
  weekday(["people", 19, 20.5]),
  weekday(["people", 12, 13]),
  weekday(["people", 18.5, 21]),
  [["rest", 10, 12], ["people", 18, 20]],
  [["rest", 9, 11], ["people", 12, 14], ["exercise", 16, 17]],
];
const SATURDAY = 5;
const pct = (hours: number) => `${+((hours / DAY_HOURS) * 100).toFixed(3)}%`;

/**
 * The drawn week in the hero: a picture of the product made of HTML, in place of the clip that
 * isn't recorded yet. Screen readers get one sentence (week.label) instead of the boxes.
 */
function renderWeek(lang: Lang): string {
  const w = strings(lang).week;
  const t = (x: string) => esc(fill(x, lang));
  const note = t(w.note);
  const days = SAMPLE_WEEK.map((blocks, i) => {
    const blks = blocks
      .map(([area, from, to]) => `<i class="blk ${area}" style="top:${pct(from - DAY_START)};height:calc(${pct(to - from)} - 2px)"></i>`)
      .join("");
    const mark =
      i === SATURDAY
        ? `<svg class="open-ring" viewBox="0 0 86 112" preserveAspectRatio="none"><path d="M44 4 C 78 6, 84 40, 80 70 C 76 100, 50 110, 30 106 C 8 100, 2 70, 6 40 C 10 14, 30 3, 52 6"/></svg>` +
          `<svg class="open-arrow" width="30" height="160" viewBox="0 0 30 160"><path d="M15 158 C 9 110, 21 60, 15 4 M15 4 L 8 16 M15 4 L 22 16"/></svg>` +
          `<span class="hand open-note">${note}</span>`
        : "";
    return `
            <div class="day"><span class="day-name"><span class="long">${t(w.days[i])}</span><span class="short">${t(w.daysShort[i])}</span></span><div class="day-col">${blks}${mark}</div></div>`;
  }).join("");
  const legend = (["rest", "people", "work", "exercise"] as const)
    .map((a) => `<li><i class="dot ${a}"></i>${t(w.legend[a])}</li>`)
    .join("");
  return `        <figure class="week">
          <div class="week-card" role="img" aria-label="${t(w.label)}">
            <div class="week-head"><span class="week-title">${t(w.title)}</span><span class="week-hours">${t(w.hours)}</span><span class="hand week-note">${note}</span></div>
            <div class="week-grid">${days}
            </div>
            <ul class="legend">${legend}</ul>
          </div>
        </figure>`;
}
