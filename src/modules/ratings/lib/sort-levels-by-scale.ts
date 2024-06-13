import type { Level } from "@/modules/levels/data/schema";

export const sortLevelsByScale = (levels: Level[]) => levels.map((level) => ({ name: level.name, scale: level.scale })).toSorted((a, b) => a.scale - b.scale)