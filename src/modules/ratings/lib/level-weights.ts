import { useAppConfigStore } from "@/store/use-app-config-store";
import { sortLevelsByScale } from "./sort-levels-by-scale";

// Niveles obtenidos de la base de datos
const levels = sortLevelsByScale(useAppConfigStore.getState().levels);
// Número de niveles a tomar en cuenta
const numLevels = levels.length;

// Calcular paso basado en número real de niveles
const step = 100 / (numLevels - 1);

// Generar pesos proporcionales para cada nivel
const levelWeights: Record<string, number> = {};

levels.forEach((level, index) => {
  levelWeights[level.name] = Number.parseFloat((index * step).toFixed(2));
});
// Dados 3 niveles (step 50%):
// 0 * 50 = 0%
// 1 * 50 = 50%
// 2* 50 = 100%

// Dados 5 niveles (step 25%):
// 0 * 25 = 0%
// 1 * 25 = 25%
// 2 * 25 = 50%
// 3 * 25 = 75%
// 4 * 25 = 100%

export default levelWeights;
