import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Rating from '@mui/material/Rating'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

const MAX_NOTE_LENGTH = 500

export default function RatingNoteForm({ initialRating, initialNote, onSave }) {
  const [rating, setRating] = useState(initialRating)
  const [note, setNote] = useState(initialNote)

  const noteLength = note.trim().length
  const tooLong = noteLength > MAX_NOTE_LENGTH
  const hasChanges = rating !== initialRating || note.trim() !== initialNote

  function handleSubmit(event) {
    event.preventDefault()
    if (tooLong) {
      return
    }
    const trimmedNote = note.trim()
    setNote(trimmedNote)
    onSave({ rating, note: trimmedNote })
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <Box component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
          <Typography component="legend" variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            Your rating
          </Typography>
          <Rating
            name="book-rating"
            value={rating}
            onChange={(event, newValue) => setRating(newValue)}
          />
        </Box>

        <TextField
          label="Private note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          multiline
          minRows={3}
          error={tooLong}
          helperText={
            tooLong
              ? `The note must be ${MAX_NOTE_LENGTH} characters or fewer.`
              : `${noteLength}/${MAX_NOTE_LENGTH} characters`
          }
          fullWidth
        />

        <Stack direction="row" spacing={2}>
          <Button type="submit" variant="contained" disabled={!hasChanges || tooLong}>
            Save rating and note
          </Button>
          {rating !== null && <Button onClick={() => setRating(null)}>Clear rating</Button>}
        </Stack>
      </Stack>
    </Box>
  )
}