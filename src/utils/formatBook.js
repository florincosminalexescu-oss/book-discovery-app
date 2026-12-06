export function formatAuthors(authors) {
  return authors.length > 0 ? authors.join(', ') : 'Unknown author'
}

export function formatYear(year) {
  return year ?? 'Unknown year'
}