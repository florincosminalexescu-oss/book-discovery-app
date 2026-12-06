import { useSearchParams } from 'react-router'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import SearchBar from '../components/SearchBar'
import { useFetch } from '../hooks/useFetch'
import { SEARCH_TYPES, buildSearchUrl, toSearchResults } from '../api/openLibrary'

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const typeParam = searchParams.get('type')
  const type = SEARCH_TYPES.includes(typeParam) ? typeParam : 'title'
  const term = searchParams.get('q')?.trim() ?? ''
  const page = Math.max(1, Number(searchParams.get('page')) || 1)

  const url = term ? buildSearchUrl({ type, term, page }) : null
  const { data, loading, error } = useFetch(url, toSearchResults)

  function handleSearch(values) {
    setSearchParams({ type: values.type, q: values.term, page: '1' })
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Search books
      </Typography>

      <SearchBar onSearch={handleSearch} />

      {/* Afișare temporară – o înlocuim la pasul următor */}
      {loading && <Typography>Loading...</Typography>}
      {error && <Typography color="error">Error: {error}</Typography>}
      {data && !loading && (
        <div>
          <Typography>{data.total} results</Typography>
          <ul>
            {data.books.map((book) => (
              <li key={book.id}>{book.title}</li>
            ))}
          </ul>
        </div>
      )}
    </Stack>
  )
}