import { useNavigate, useParams } from 'react-router'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd'
import BookCover from '../components/BookCover'
import StatusMessage from '../components/StatusMessage'
import { useFetch } from '../hooks/useFetch'
import { buildWorkUrl, isValidWorkId, toBookDetails } from '../api/openLibrary'
import { formatAuthors, formatYear } from '../utils/formatBook'

export default function BookDetailsPage() {
  const { workId } = useParams()
  const navigate = useNavigate()

  const validId = isValidWorkId(workId)
  const url = validId ? buildWorkUrl(workId) : null
  const { data, loading, error } = useFetch(url, toBookDetails)

  const ready = data && !loading && !error
  const book = ready ? data.book : null

  return (
    <Stack spacing={3}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ alignSelf: 'flex-start' }}
      >
        Back
      </Button>

      {!validId && <StatusMessage type="error" message="This book link is not valid." />}

      {loading && <StatusMessage type="loading" message="Loading book details..." />}

      {error && <StatusMessage type="error" message={`Could not load this book. ${error}`} />}

      {ready && !book && <StatusMessage type="empty" message="This book was not found." />}

      {book && (
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 5, md: 4 }}>
            <BookCover coverId={book.coverId} title={book.title} size="L" height={420} />
          </Grid>

          <Grid size={{ xs: 12, sm: 7, md: 8 }}>
            <Stack spacing={2}>
              <Typography variant="h4" component="h1">
                {book.title}
              </Typography>

              <Typography variant="h6" component="p" color="text.secondary">
                {formatAuthors(book.authors)}
              </Typography>

              <Typography>
                <strong>First published:</strong> {formatYear(book.firstPublishYear)}
              </Typography>

              <Typography>
                <strong>Editions:</strong> {book.editionCount ?? 'Unknown'}
              </Typography>

              <Button
                variant="contained"
                startIcon={<BookmarkAddIcon />}
                disabled
                sx={{ alignSelf: 'flex-start' }}
              >
                Save to reading list
              </Button>
            </Stack>
          </Grid>
        </Grid>
      )}
    </Stack>
  )
}