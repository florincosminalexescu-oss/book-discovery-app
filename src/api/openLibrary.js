const SEARCH_URL = 'https://openlibrary.org/search.json'
const COVER_URL = 'https://covers.openlibrary.org/b/id'

export const RESULTS_PER_PAGE = 20
export const SEARCH_TYPES = ['title', 'author', 'subject']

const FIELDS = [
  'key',
  'title',
  'author_name',
  'first_publish_year',
  'cover_i',
  'edition_count',
].join(',')

export function buildSearchUrl({ type, term, page }) {
  const params = new URLSearchParams({
    [type]: term,
    page: String(page),
    limit: String(RESULTS_PER_PAGE),
    fields: FIELDS,
  })
  return `${SEARCH_URL}?${params}`
}

export function toBook(doc) {
  return {
    id: doc.key.replace('/works/', ''),
    title: doc.title ?? 'Untitled',
    authors: doc.author_name ?? [],
    firstPublishYear: doc.first_publish_year ?? null,
    editionCount: doc.edition_count ?? null,
    coverId: doc.cover_i ?? null,
  }
}

export function toSearchResults(data) {
  return {
    total: data.numFound ?? data.num_found ?? 0,
    books: (data.docs ?? []).map(toBook),
  }
}

export function getCoverUrl(coverId, size = 'M') {
  if (coverId === null) {
    return null
  }
  return `${COVER_URL}/${coverId}-${size}.jpg`
}


const WORK_ID_PATTERN = /^OL\d+W$/

export function isValidWorkId(workId) {
  return WORK_ID_PATTERN.test(workId)
}

export function buildWorkUrl(workId) {
  const params = new URLSearchParams({
    q: `key:/works/${workId}`,
    fields: FIELDS,
  })
  return `${SEARCH_URL}?${params}`
}

export function toBookDetails(data) {
  const doc = data.docs?.[0]
  return { book: doc ? toBook(doc) : null }
}