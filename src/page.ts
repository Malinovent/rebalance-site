// Script for plain content pages (legal pages): fonts, styles and the language switch.
// No visit count here, so the scoreboard only counts landing-page visits.
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource/atkinson-hyperlegible/latin-400.css";
import "@fontsource/atkinson-hyperlegible/latin-700.css";
import "./styles.css";
import { wireLangSwitch } from "./lib/langSwitch";
import { wireMenu } from "./lib/menu";

wireLangSwitch(document, location.search);
wireMenu(document);
