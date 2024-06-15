import type { Level } from "@/modules/levels/data/schema";

export const sortLevelsByScale = (levels: Level[]) => levels.toSorted((a, b) => a.scale - b.scale)