import type { Guideline, Inquiry } from '../types/inquiry'

export function getRelevantGuidelines(guidelines: Guideline[], inquiry: Inquiry) {
  return guidelines.filter((item) =>
    item.category === inquiry.category || inquiry.suggestion?.guidelineIds.includes(item.id)
  )
}
