import { isWeekdayClosed } from './openingHours'

/**
 * Wöchentliches Mittagsmenü — neue Woche einfach oben eintragen.
 * validFrom / validUntil: ISO-Datum (YYYY-MM-DD).
 * Gültig ab 00:00 Ortszeit am validFrom-Tag bis einschliesslich validUntil.
 */
export const lunchMenuWeeks = [
  {
    id: '2026-w49',
    validFrom: '2026-11-30',
    validUntil: '2026-12-06',
    starter: {
      name: 'Suppe oder Salat',
    },
    mains: [
      {
        name: 'Rindsbraten',
        description: 'Mit Ofenkartoffeln und Gemüse',
        price: '22.50',
      },
      {
        name: 'Rigatoni Alfredo',
        description: 'An cremiger Käsesauce',
        price: '19.50',
      },
    ],
  },
  {
    id: '2026-w50',
    validFrom: '2026-12-07',
    validUntil: '2026-12-13',
    starter: {
      name: 'Suppe oder Salat',
    },
    mains: [
      {
        name: 'Ossobuco vom Schwein',
        description: 'Mit Kartoffelstock und Gemüse',
        price: '22.50',
      },
      {
        name: 'Penne all’arrabbiata',
        description: 'An pikanter Tomatensauce',
        price: '19.50',
      },
    ],
  },
  {
    id: '2026-w51',
    validFrom: '2026-12-14',
    validUntil: '2026-12-20',
    starter: {
      name: 'Suppe oder Salat',
    },
    mains: [
      {
        name: 'Rindsgeschnetzeltes',
        description: 'Mit Nudeln und Gemüse',
        price: '22.50',
      },
      {
        name: 'Gnocchi alla Sorrentina',
        description: 'Mit Tomatensauce und Mozzarella',
        price: '19.50',
      },
    ],
  },
]

function toLocalDateStr(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getActiveLunchWeek(date = new Date()) {
  const today = toLocalDateStr(date)

  // Matches from 00:00 local on validFrom through the end of validUntil.
  return (
    lunchMenuWeeks.find((week) => {
      if (today < week.validFrom) return false
      if (week.validUntil && today > week.validUntil) return false
      return true
    }) ?? null
  )
}

export function getLunchMenuForDate(date = new Date()) {
  const dayIndex = date.getDay()
  const closed = isWeekdayClosed(dayIndex)
  const week = getActiveLunchWeek(date)

  return {
    closed,
    week,
    dateLabel: date.toLocaleDateString('de-CH', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
    dayName: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][
      dayIndex
    ],
  }
}
