export type Priority = 'high' | 'medium' | 'low'
export type InquiryStatus = 'new' | 'open' | 'closed'
export type Category = 'Levering' | 'Reklamation' | 'Retur' | 'Ordre' | 'Produkt' | 'Andet'

export interface Inquiry {
  id: string
  customerName: string
  email: string
  orderNumber: string
  subject: string
  message: string
  category: Category
  priority: Priority
  status: InquiryStatus
  receivedAt: string
  reply: string
  orderDetails: string
  history: string
  suggestion?: AISuggestion
}

export interface Guideline {
  id: string
  title: string
  category: Category
  description: string
}

export interface AISuggestion {
  summary: string
  category: Category
  priority: Priority
  draft: string
  guidelineIds: string[]
  warning?: string
  reason: string
}
