export function formatWaitingTime(receivedAt: string) {
  const minutes = Math.max(0, Math.floor((Date.now() - Date.parse(receivedAt)) / 60000))
  if (minutes < 60) return `${minutes} min.`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} t. ${minutes % 60} min.`

  return `${Math.floor(hours / 24)} d. ${hours % 24} t.`
}
