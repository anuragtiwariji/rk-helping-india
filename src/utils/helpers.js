// Small shared helpers (demo utilities — no backend)

export function formatNumber(n) {
  if (n === undefined || n === null) return '0'
  if (n >= 10000000) return (n / 10000000).toFixed(1).replace(/\.0$/, '') + 'Cr'
  if (n >= 100000) return (n / 100000).toFixed(1).replace(/\.0$/, '') + 'L'
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K'
  return String(n)
}

export function formatViews(n) {
  return formatNumber(n) + ' views'
}

export function formatMoney(n) {
  return '₹' + Number(n || 0).toLocaleString('en-IN')
}

export function formatDate(dateStr) {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function timeAgo(dateStr) {
  const then = new Date(dateStr).getTime()
  const diff = Date.now() - then
  const days = Math.floor(diff / 86400000)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`
  return `${Math.floor(days / 30)} months ago`
}

export function classNames(...parts) {
  return parts.filter(Boolean).join(' ')
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim())
}

// Simple client-side validation for demo forms
export function validateRequired(fields) {
  const errors = {}
  fields.forEach(({ name, value, label, type }) => {
    if (!String(value || '').trim()) {
      errors[name] = `${label} ज़रूरी है`
    } else if (type === 'email' && !isValidEmail(value)) {
      errors[name] = `${label} सही नहीं है`
    }
  })
  return errors
}

// Video access rule demo: first 2 eligible videos free, premium after that
export function canWatch(video, isPremiumMember) {
  if (!video) return false
  if (!video.isPremium) return true
  return Boolean(isPremiumMember)
}

export function planBadge(planId) {
  const map = { free: 'badge-muted', silver: 'badge-blue', gold: 'badge-cyan', yearly: 'badge-cyan' }
  return map[planId] || 'badge-muted'
}
