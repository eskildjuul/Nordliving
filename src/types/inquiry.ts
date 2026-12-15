export type Priority = 'high' | 'medium' | 'low'
export type InquiryStatus = 'new' | 'open' | 'closed'

export interface Inquiry {
  id: string
  customerName: string
  subject: string
  category: string
  priority: Priority
  waitingTime: string
  status: InquiryStatus
  message: string
}

export interface AISuggestion {
  summary: string
  category: string
  priority: Priority
  draft: string
  warning: string
  reason: string
  guidelines: string
}
