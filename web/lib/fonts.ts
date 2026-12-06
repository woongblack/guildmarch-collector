// The site's typefaces, served from guildmarch.com itself (next/font copies them in at build time)
// rather than from Google Fonts: no third-party connection before text can show, and each face gets
// a fallback sized to match it, so text doesn't jump when the real face arrives.
// The Korean and Chinese faces come in many unicode-range slices; browsers fetch only the slices a
// page's text needs, so they aren't preloaded. Almendra (numbers and Latin display text) is small.
import { Almendra, Gowun_Dodum, Hahmlet, Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";

const almendra = Almendra({ weight: ["400", "700"], subsets: ["latin"], display: "swap", variable: "--font-almendra" });
const hahmlet = Hahmlet({ weight: ["500", "700", "800"], display: "swap", preload: false, variable: "--font-hahmlet" });
const gowun = Gowun_Dodum({ weight: "400", display: "swap", preload: false, variable: "--font-gowun" });
// Traditional Chinese pages only: the CSS uses these under :lang(zh-Hant-TW), so other pages never fetch them
const notoSans = Noto_Sans_TC({ weight: ["400", "500"], display: "swap", preload: false, variable: "--font-noto-sans-tc" });
const notoSerif = Noto_Serif_TC({ weight: ["600", "800"], display: "swap", preload: false, variable: "--font-noto-serif-tc" });

export const fontVariables = [almendra, hahmlet, gowun, notoSans, notoSerif].map((f) => f.variable).join(" ");
