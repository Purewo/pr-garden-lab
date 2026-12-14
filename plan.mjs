export function plan(plants, capacity) {
  const trays = Math.floor(plants / capacity)
  return { trays, spare: trays * capacity - plants }
}
