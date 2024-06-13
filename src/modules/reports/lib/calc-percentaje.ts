/**
 * Calculates the percentage based on the given rating, minimum scale, and maximum scale.
 * 
 * @param calificacion - The rating value.
 * @param minScale - The minimum scale value.
 * @param maxScale - The maximum scale value.
 * @returns The calculated percentage.
 */

export const calculatePercentage = (score: number, minScale: number, maxScale: number) => {
  return ((score - minScale) / (maxScale - minScale)) * 100;
}
