import { normalize } from './browser'

export function matchesQuery(query: string, value: string) {
  const text = normalize(value)
  return normalize(query).split(/\s+/).every(word => text.includes(word))
}
