/** Turn a self-assessed 0–100 weight into a readable band. */
export function bandFor(level) {
  if (level >= 85) return 'ADVANCED'
  if (level >= 70) return 'WORKING'
  if (level >= 55) return 'FAMILIAR'
  return 'LEARNING'
}
