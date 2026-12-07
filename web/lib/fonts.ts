// The site's typefaces, served from guildmarch.com itself: no third-party connection before text can
// show. The files come from npm (the @fontsource packages, pinned in package-lock.json), so a build
// never asks Google Fonts for anything. next/font/google did, and Google now and then answers with
// font addresses that have no file extension, which crashes next/font: it stopped the 2026-12-07 update.
// The Korean and Chinese faces come in many unicode-range slices; browsers fetch only the slices a
// page's text needs, so they aren't preloaded. Their names and matched fallbacks are in globals.css.
// The Chinese ones are used only under :lang(zh-Hant-TW), so other pages never fetch their files.
import localFont from "next/font/local";
import "@fontsource-variable/hahmlet/wght.css";
import "@fontsource/gowun-dodum/400.css";
import "@fontsource-variable/noto-sans-tc/wght.css";
import "@fontsource-variable/noto-serif-tc/wght.css";

// Almendra (numbers and Latin display text) is small and on every page, so its basic Latin is preloaded.
// Two parts with the unicode ranges from the package's own CSS: next/font/local has no ranges of its own.
const almendra = localFont({
  src: [
    { path: "../node_modules/@fontsource/almendra/files/almendra-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/almendra/files/almendra-latin-700-normal.woff2", weight: "700" },
  ],
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" }],
  variable: "--font-almendra-latin",
});
const almendraExt = localFont({
  src: [
    { path: "../node_modules/@fontsource/almendra/files/almendra-latin-ext-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/almendra/files/almendra-latin-ext-700-normal.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF" }],
  variable: "--font-almendra-ext",
});

export const fontVariables = `${almendra.variable} ${almendraExt.variable}`;
