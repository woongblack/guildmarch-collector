// Section ids for h2 headings, so a section can be linked to directly (#how-many-by-region) and
// search engines can offer "jump to" links. Taken from the English heading in every language, so the
// same section has the same id on /ko/, /en/ and /zh-tw/.
export function anchor(heading: string) {
  return heading
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .split("-")
    .slice(0, 8)
    .join("-");
}
