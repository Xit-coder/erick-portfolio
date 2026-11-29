export function readStorage(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}

export function writeStorage(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch {}
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const normalize = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

export async function copyText(text: string) {
  await navigator.clipboard.writeText(text)
}
