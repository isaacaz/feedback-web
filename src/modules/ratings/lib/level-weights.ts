import { useAppConfigStore } from "@/store/use-app-config-store";
import { sortLevelsByScale } from "./sort-levels-by-scale";

// Damos por hecho que el número de levels en firebase será 3
const levels = sortLevelsByScale(useAppConfigStore.getState().levels);
// Dado que usaremos una escala de votación del 1 al 5, agregremos 2 a levels.length
const numLevels = levels.length + 2;
// Asignamos el valor de cada paso como 20% (100/5)
const step = 100 / numLevels;
// Declaramos una constante "Pesos de nivel"
const levelWeights: Record<string, number> = {};
 
// Por cada nivel (3)
levels.forEach((level, index) => {
  // Determinamos que el valor de level será
  // [(Indice * 2 ) + 1] * 20
  levelWeights[level.name] =(((index * 2) + 1) * (step));
  // Siendo los valores esperados:
  // [(0 * 2 ) + 1] * 20 = 20
  // [(1 * 2 ) + 1] * 20 = 60
  // [(2 * 2 ) + 1] * 20 = 100
});

export default levelWeights;