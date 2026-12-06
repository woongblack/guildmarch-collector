// Which "Dungeons & Raids" > "Boss Kills" statistics score (R-15), by statistic ID.
// Collection stores every counter in that category; only the ones listed here count. Editing this
// list rescores from the stored readings, no recollection needed.
//
// IDs from scripts/probe-raids.ts on KR level-60 characters (2026-12-06). Each counter is the last
// boss of one dungeon. Level ranges: classic dungeons as in the original game; Forever's new
// dungeons from published guides, because the journal-instance index in the static-forever
// namespace came back empty.
//
// Not listed on purpose (below the level-60 range): Ragefire Chasm 15027, Deadmines 63570,
// Wailing Caverns 15028, Shadowfang Keep 1092, Stockade 15029, Blackfathom Deeps 6137,
// Gnomeregan 6140, Razorfen Kraul 6139, Scarlet Monastery 1093/6786, Razorfen Downs 6141,
// Uldaman 6142, Zul'Farrak 1094, Maraudon 6143, Sunken Temple 6144, and Forever's Hall of Thanes
// 63573 (13-18), Ruins of Lordaeron 63571 (15-20), City of Dalaran 63572/63589 (28-33),
// Alcaz Prison 63575 (48-53).
// Raid bosses (12/9 raids) are added once a probe after 12/9 shows their IDs.
export type InstanceKind = "dungeon" | "raid";

export const SCORED_STATISTICS: Record<string, InstanceKind> = {
  "1095": "dungeon",  // Emperor Dagran Thaurissan, Blackrock Depths (52-60)
  "6145": "dungeon",  // Overlord Wyrmthalak, Lower Blackrock Spire (55-60)
  "1096": "dungeon",  // General Drakkisath, Upper Blackrock Spire (55-60, 10-player)
  "6146": "dungeon",  // King Gordok, Dire Maul (55-60)
  "15030": "dungeon", // Darkmaster Gandling, Scholomance (58-60)
  "15031": "dungeon", // Baron Rivendare, Stratholme (58-60)
  "63574": "dungeon", // Nanaya, Shaper's Terrace (Forever, 58-60)
};
