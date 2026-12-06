import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Snackbar from '@mui/material/Snackbar'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd'
import DeleteIcon from '@mui/icons-material/Delete'
import BookCover from '../components/BookCover'
import RatingNoteForm from '../components/RatingNoteForm'
import StatusMessage from '../components/StatusMessage'
import StatusSelect from '../components/StatusSelect'
import { useFetch } from '../hooks/useFetch'
import { buildWorkUrl, isValidWorkId, toBookDetails } from '../api/openLibrary'
import { formatAuthors, formatYear } from '../utils/formatBook'
import { useReadingList } from '../context/ReadingListContext'

export default function BookDetailsPage() {
  const { workId } = useParams()
  const navigate = useNavigate()
  const { getEntry, dispatch } = useReadingList()
  const [message, setMessage] = useState('')

  const validId = isValidWorkId(workId)
  const url = validId ? buildWorkUrl(workId) : null
  const { data, loading, error } = useFetch(url, toBookDetails)

  const ready = data && !loading && !error
  const book = ready ? data.book : null
  const entry = book ? getEntry(book.id) : null

  function handleSave() {
    dispatch({ type: 'ADD_BOOK', book, addedAt: Date.now() })
    setMessage('Book saved to your reading list.')
  }

  function handleRemove() {
    dispatch({ type: 'REMOVE_BOOK', id: book.id })
    setMessage('Book removed from your reading list.')
  }

  function handleStatusChange(status) {
    dispatch({ type: 'SET_STATUS', id: book.id, status })
    setMessage('Status updated.')
  }

  function handleRatingNoteSave({ rating, note }) {
    dispatch({ type: 'SET_RATING', id: book.id, rating })
    dispatch({ type: 'SET_NOTE', id: book.id, note })
    setMessage('Rating and note saved.')
  }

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
                <Paper variant="outlined" sx={{ p: 3 }}>
                  <Stack spacing={3}>
                    <Typography variant="h6" component="h2">
                      Your reading list
                    </Typography>

                    <StatusSelect value={entry.status} onChange={handleStatusChange} />

                    <RatingNoteForm
                      key={entry.id}
                      initialRating={entry.rating}
                      initialNote={entry.note}
                      onSave={handleRatingNoteSave}
                    />

                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={handleRemove}
                      sx={{ alignSelf: 'flex-start' }}
                    >
                      Remove from reading list
                    </Button>
                  </Stack>
                </Paper>
              ) : (
                <Button
                  variant="contained"
                  startIcon={<BookmarkAddIcon />}
                  onClick={handleSave}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Save to reading list
                </Button>
              )}
            </Stack>
          </Grid>
        </Grid>
      )}

      <Snackbar
        open={message !== ''}
        autoHideDuration={3000}
        onClose={() => setMessage('')}
        message={message}
      />
    </Stack>
  )
}