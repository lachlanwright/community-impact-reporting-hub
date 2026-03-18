import { isAfter, isBefore, parseISO } from 'date-fns'

export const inDateRange = (value: string, fromDate: string, toDate: string): boolean => {
  if (!value) {
    return false
  }

  const date = parseISO(value)

  if (fromDate && isBefore(date, parseISO(fromDate))) {
    return false
  }

  if (toDate && isAfter(date, parseISO(toDate))) {
    return false
  }

  return true
}

export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  }).format(value)

export const formatNumber = (value: number): string => new Intl.NumberFormat('en-AU').format(value)

export const formatDate = (value: string): string =>
  new Intl.DateTimeFormat('en-AU', { dateStyle: 'medium' }).format(parseISO(value))
