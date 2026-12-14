export function plan(plants, capacity) {
  const trays = Math.ceil(plants / capacity)
  return { trays, spare: trays * capacity - plants }
}
