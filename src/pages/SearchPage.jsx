import Typography from '@mui/material/Typography'
import SearchBar from '../components/SearchBar'
import Stack from '@mui/material/Stack'



export default function SearchPage() {
  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Search books
      </Typography>
      <SearchBar onSearch={(values) => console.log(values)} />
    </Stack>
  )
}

