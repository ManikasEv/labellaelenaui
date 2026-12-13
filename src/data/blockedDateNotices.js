const blockedDateNotices = [
  {
    date: '2026-10-06',
    message:
      'Dienstag, 6. Oktober ist diese Woche geschlossen. Bitte wählen Sie ein anderes Datum.',
    visibleUntil: '2026-10-10',
  },
  {
    date: '2026-10-07',
    message:
      'Mittwoch, 7. Oktober ist diese Woche geschlossen. Bitte wählen Sie ein anderes Datum.',
    visibleUntil: '2026-10-10',
  },
  {
    date: '2026-10-08',
    message:
      'Donnerstag, 8. Oktober ist diese Woche geschlossen. Bitte wählen Sie ein anderes Datum.',
    visibleUntil: '2026-10-10',
  },
  {
    date: '2026-10-09',
    message:
      'Freitag, 9. Oktober ist diese Woche geschlossen. Bitte wählen Sie ein anderes Datum.',
    visibleUntil: '2026-10-10',
  },
  {
    date: '2026-11-21',
    message:
      'Samstag, 21. November ist ausgebucht (Gruppenreservation). Bitte wählen Sie ein anderes Datum.',
    visibleUntil: '2026-11-22',
  },
  {
    date: '2026-11-22',
    message:
      'Sonntag, 22. November: wegen Renovation geschlossen. Bitte wählen Sie ein anderes Datum.',
    visibleUntil: '2026-11-24',
  },
  {
    date: '2026-11-23',
    message:
      'Montag, 23. November: wegen Renovation geschlossen. Bitte wählen Sie ein anderes Datum.',
    visibleUntil: '2026-11-24',
  },
  {
    date: '2026-12-22',
    endDate: '2027-01-06',
    message:
      'Vom 22. Dezember 2026 bis 6. Januar 2027 haben wir Betriebsferien. Online-Reservationen in diesem Zeitraum sind nicht möglich.',
    visibleUntil: '2027-01-07',
  },
]

function parseLocalDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function isNoticeVisible(notice, now = new Date()) {
  return now < parseLocalDate(notice.visibleUntil)
}

function dateInNoticeRange(dateStr, notice) {
  if (notice.endDate) {
    return dateStr >= notice.date && dateStr <= notice.endDate
  }
  return notice.date === dateStr
}

export function getActiveBlockedDateNotices(now = new Date()) {
  return blockedDateNotices.filter((notice) => isNoticeVisible(notice, now))
}

export function getBlockedDateNotice(dateStr, now = new Date()) {
  const notice = blockedDateNotices.find(
    (entry) => isNoticeVisible(entry, now) && dateInNoticeRange(dateStr, entry),
  )
  return notice?.message ?? null
}

/** Dates covered by currently visible period/day notices (for calendar blocking). */
export function getNoticeBlockedDates(now = new Date()) {
  const dates = []
  for (const notice of getActiveBlockedDateNotices(now)) {
    if (!notice.endDate) {
      dates.push(notice.date)
      continue
    }
    const cursor = parseLocalDate(notice.date)
    const end = parseLocalDate(notice.endDate)
    while (cursor <= end) {
      const y = cursor.getFullYear()
      const m = String(cursor.getMonth() + 1).padStart(2, '0')
      const d = String(cursor.getDate()).padStart(2, '0')
      dates.push(`${y}-${m}-${d}`)
      cursor.setDate(cursor.getDate() + 1)
    }
  }
  return dates
}
