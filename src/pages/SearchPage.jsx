import { useSearchParams } from 'react-router'
import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'
import Pagination from '@mui/material/Pagination'
import Typography from '@mui/material/Typography'
import SearchBar from '../components/SearchBar'
import BookCard from '../components/BookCard'
import StatusMessage from '../components/StatusMessage'
import { useFetch } from '../hooks/useFetch'
import {
  RESULTS_PER_PAGE,
  SEARCH_TYPES,
  buildSearchUrl,
  toSearchResults,
} from '../api/openLibrary'

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const typeParam = searchParams.get('type')
  const type = SEARCH_TYPES.includes(typeParam) ? typeParam : 'title'
  const term = searchParams.get('q')?.trim() ?? ''
  const page = Math.max(1, Number(searchParams.get('page')) || 1)

  const url = term ? buildSearchUrl({ type, term, page }) : null
  const { data, loading, error } = useFetch(url, toSearchResults)

  const totalPages = data ? Math.ceil(data.total / RESULTS_PER_PAGE) : 0
  const hasResults = data && !loading && !error && data.books.length > 0
  const noResults = data && !loading && !error && data.books.length === 0

  function handleSearch(values) {
    setSearchParams({ type: values.type, q: values.term, page: '1' })
  }

  function handlePageChange(event, newPage) {
    setSearchParams({ type, q: term, page: String(newPage) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Search books
      </Typography>

      <SearchBar
        key={`${type}:${term}`}
        initialType={type}
        initialTerm={term}
        onSearch={handleSearch}
      />

      {!term && (
        <StatusMessage type="empty" message="Search for books by title, author, or subject." />
      )}

      {loading && <StatusMessage type="loading" message="Searching books..." />}

      {error && (
        <StatusMessage type="error" message={`Could not load results. ${error}`} />
      )}

      {noResults && <StatusMessage type="empty" message={`No books found for "${term}".`} />}

      {hasResults && (
        <>
          <Typography color="text.secondary">
            {data.total.toLocaleString()} results · page {page} of {totalPages}
          </Typography>

          <Grid container spacing={3}>
            {data.books.map((book) => (
              <Grid key={book.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <BookCard book={book} />
              </Grid>
            ))}
          </Grid>

          {totalPages > 1 && (
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
              sx={{ alignSelf: 'center' }}
            />
          )}
        </>
      )}
    </Stack>
  )
}