import { useAppConfigStore } from "@/store/use-app-config-store";
import { sortLevelsByScale } from "./sort-levels-by-scale";

const levels = sortLevelsByScale(useAppConfigStore.getState().levels);
const numLevels = levels.length;
const step = 100 / numLevels;
const levelWeights: Record<string, number> = {};

levels.forEach((level, index) => {
  levelWeights[level.name] = (index + 1) * step;
});

export default levelWeights;