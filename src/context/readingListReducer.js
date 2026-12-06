export const STATUSES = [
  { value: 'want-to-read', label: 'Want to Read' },
  { value: 'reading', label: 'Reading' },
  { value: 'finished', label: 'Finished' },
]

export function getStatusLabel(status) {
  return STATUSES.find((item) => item.value === status)?.label ?? 'Unknown'
}

export function readingListReducer(entries, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      if (entries.some((entry) => entry.id === action.book.id)) {
        return entries
      }
      const newEntry = {
        ...action.book,
        status: 'want-to-read',
        rating: null,
        note: '',
        addedAt: action.addedAt,
      }
      return [newEntry, ...entries]
    }

    case 'REMOVE_BOOK':
      return entries.filter((entry) => entry.id !== action.id)

    case 'SET_STATUS':
      return entries.map((entry) =>
        entry.id === action.id ? { ...entry, status: action.status } : entry,
      )

    case 'SET_RATING':
      return entries.map((entry) =>
        entry.id === action.id ? { ...entry, rating: action.rating } : entry,
      )

    case 'SET_NOTE':
      return entries.map((entry) =>
        entry.id === action.id ? { ...entry, note: action.note } : entry,
      )

    default:
      throw new Error(`Unknown reading list action: ${action.type}`)
  }
}