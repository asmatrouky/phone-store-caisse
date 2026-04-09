export function formatDay(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR')
}

export function formatDateTime(dateString) {
  const date = new Date(dateString)
  return date.toLocaleString('fr-FR')
}

export function getDayKey(dateString) {
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}