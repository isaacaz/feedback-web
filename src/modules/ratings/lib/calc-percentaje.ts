/**
 * Calculates the percentage based on the given rating, minimum scale, and maximum scale.
 * 
 * @param calificacion - The rating value.
 * @param minScale - The minimum scale value.
 * @param maxScale - The maximum scale value.
 * @returns The calculated percentage.
 */

export const calculatePercentage = (score: number, minScale: number, maxScale: number) => {
  const result = ((score - minScale) / (maxScale - minScale)) * 100
  //console.log("🚀 ~ calculatePercentage ~ result:", { score, result })

  // TODO: This is a temporary fix for the issue with the calculation of the percentage.
  /*  if (result === 0) result = 5; */

  return Number(result.toFixed(2));
}
