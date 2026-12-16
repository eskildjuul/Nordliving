import type { Guideline } from '../types/inquiry'

export async function loadGuidelinesData(): Promise<Guideline[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/guidelines.json`)
  if (!response.ok) throw new Error('Kunne ikke hente retningslinjer.')

  const guidelines: Guideline[] = await response.json()
  if (!Array.isArray(guidelines) || guidelines.some((item) =>
    !item?.id || !item.title || !item.category || !item.description
  )) {
    throw new Error('Ugyldige retningslinjer.')
  }

  return guidelines
}
