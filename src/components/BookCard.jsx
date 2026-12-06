import { Link as RouterLink } from 'react-router'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import BookCover from './BookCover'
import { formatAuthors, formatYear } from '../utils/formatBook'

export default function BookCard({ book, children }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea
        component={RouterLink}
        to={`/books/${book.id}`}
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          justifyContent: 'flex-start',
        }}
      >
        <BookCover coverId={book.coverId} title={book.title} />
        <CardContent>
          <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 500 }}>
            {book.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {formatAuthors(book.authors)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {formatYear(book.firstPublishYear)}
          </Typography>
        </CardContent>
      </CardActionArea>
      {children}
    </Card>
  )
}