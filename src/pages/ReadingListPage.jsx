import { useState } from 'react'
import { Link as RouterLink } from 'react-router'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Rating from '@mui/material/Rating'
import Stack from '@mui/material/Stack'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Typography from '@mui/material/Typography'
import DeleteIcon from '@mui/icons-material/Delete'
import BookCard from '../components/BookCard'
import StatusMessage from '../components/StatusMessage'
import StatusSelect from '../components/StatusSelect'
import { STATUSES } from '../context/readingListReducer'
import { useReadingList } from '../context/ReadingListContext'

const FILTERS = [{ value: 'all', label: 'All' }, ...STATUSES]

export default function ReadingListPage() {
  const { entries, dispatch } = useReadingList()
  const [filter, setFilter] = useState('all')

  const visibleEntries =
    filter === 'all' ? entries : entries.filter((entry) => entry.status === filter)

  function countFor(value) {
    if (value === 'all') {
      return entries.length
    }
    return entries.filter((entry) => entry.status === value).length
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        My reading list
      </Typography>

      {entries.length === 0 ? (
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
                    <StatusMessage
            type="empty"
            message="Your reading list is empty. Search for books and save the ones you want to read."
          />
          <Button variant="contained" component={RouterLink} to="/">
            Search books
          </Button>
        </Stack>
      ) : (
        <>
          <Tabs
            value={filter}
            onChange={(event, newValue) => setFilter(newValue)}
            variant="scrollable"
            allowScrollButtonsMobile
            aria-label="Filter reading list by status"
          >
            {FILTERS.map((item) => (
              <Tab
                key={item.value}
                value={item.value}
                label={`${item.label} (${countFor(item.value)})`}
              />
            ))}
          </Tabs>

          {visibleEntries.length === 0 ? (
            <StatusMessage type="empty" message="No books with this status yet." />
          ) : (
            <Grid container spacing={3}>
              {visibleEntries.map((entry) => (
                <Grid key={entry.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                  <BookCard book={entry}>
                    <Box sx={{ px: 2, pb: 2 }}>
                      <Stack spacing={1.5}>
                        {entry.rating !== null && (
                          <Rating value={entry.rating} readOnly size="small" />
                        )}

                        {entry.note && (
                          <Typography variant="body2" color="text.secondary" noWrap>
                            Note: {entry.note}
                          </Typography>
                        )}

                        <StatusSelect
                          value={entry.status}
                          size="small"
                          onChange={(status) =>
                            dispatch({ type: 'SET_STATUS', id: entry.id, status })
                          }
                        />

                        <Button
                          color="error"
                          startIcon={<DeleteIcon />}
                          onClick={() => dispatch({ type: 'REMOVE_BOOK', id: entry.id })}
                          aria-label={`Remove ${entry.title} from reading list`}
                        >
                          Remove
                        </Button>
                      </Stack>
                    </Box>
                  </BookCard>
                </Grid>
              ))}
            </Grid>
          )}
        </>
      )}
    </Stack>
  )
}