import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import SearchIcon from '@mui/icons-material/Search'

const MAX_LENGTH = 100

export default function SearchBar({ onSearch, initialType = 'title', initialTerm = '' }) {
  const [type, setType] = useState(initialType)
  const [term, setTerm] = useState(initialTerm)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = term.trim()

    if (trimmed === '') {
      setError('Please enter a search term.')
      return
    }

    if (trimmed.length > MAX_LENGTH) {
      setError(`The search term must be ${MAX_LENGTH} characters or fewer.`)
      return
    }

    setError('')
    onSearch({ type, term: trimmed })
  }

  function handleTermChange(event) {
    setTerm(event.target.value)
    if (error) {
      setError('')
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit} role="search">
            <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ alignItems: { xs: 'stretch', sm: 'flex-start' } }}
      >
        <TextField
          select
          label="Search by"
          value={type}
          onChange={(event) => setType(event.target.value)}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="title">Title</MenuItem>
          <MenuItem value="author">Author</MenuItem>
          <MenuItem value="subject">Subject</MenuItem>
        </TextField>

        <TextField
          label="Search term"
          value={term}
          onChange={handleTermChange}
          error={error !== ''}
          helperText={error}
          fullWidth
        />

        <Button
          type="submit"
          variant="contained"
          startIcon={<SearchIcon />}
          sx={{ height: 56, flexShrink: 0 }}
        >
          Search
        </Button>
      </Stack>
    </Box>
  )
}