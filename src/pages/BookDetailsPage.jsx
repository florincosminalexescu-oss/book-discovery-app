import { useNavigate, useParams } from 'react-router'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd'
import BookmarkAddedIcon from '@mui/icons-material/BookmarkAdded'
import DeleteOutlineIcon from '@mui/icons-material/Delete'
import BookCover from '../components/BookCover'
import { useReadingList } from '../context/readingListContext'
import StatusMessage from '../components/StatusMessage'
import { useFetch } from '../hooks/useFetch'
import { getStatusLabel } from '../context/readingListReducer'
import { buildWorkUrl, isValidWorkId, toBookDetails } from '../api/openLibrary'
import { formatAuthors, formatYear } from '../utils/formatBook'

export default function BookDetailsPage() {
  const { workId } = useParams()
  const navigate = useNavigate()
  const { getEntry, dispatch } = useReadingList()

  const validId = isValidWorkId(workId)
  const url = validId ? buildWorkUrl(workId) : null
  const { data, loading, error } = useFetch(url, toBookDetails)

  const ready = data && !loading && !error
  const book = ready ? data.book : null
  const entry = book ? getEntry(book.id) : null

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

              {entry ? (
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                >
                  <Chip
                    color="success"
                    icon={<BookmarkAddedIcon />}
                    label={`In your reading list: ${getStatusLabel(entry.status)}`}
                  />
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteOutlineIcon />}
                    onClick={() => dispatch({ type: 'REMOVE_BOOK', id: book.id })}
                  >
                    Remove
                  </Button>
                </Stack>
              ) : (
                <Button
                  variant="contained"
                  startIcon={<BookmarkAddIcon />}
                  onClick={() => dispatch({ type: 'ADD_BOOK', book, addedAt: Date.now() })}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Save to reading list
                </Button>
              )}
            </Stack>
          </Grid>
        </Grid>
      )}
    </Stack>
  )
}