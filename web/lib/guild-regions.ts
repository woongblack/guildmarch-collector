// Region guild lists (/guilds/{region}/): which regions have one worth indexing
import { guildCards, guildsSample, type Region } from "./data.ts";

// Fewer guilds than this and the list is too thin to be a page of its own (Taiwan has none yet)
export const REGION_MIN = 5;

export const regionCards = (region: Region) => guildCards().filter((c) => c.region === region);
export const regionListIndexable = (region: Region) => !guildsSample() && regionCards(region).length >= REGION_MIN;
