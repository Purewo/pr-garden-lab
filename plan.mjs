export function plan(plants, capacity) {
  const trays = Math.floor((plants - 1) / capacity) + 1
  return { trays }
}
