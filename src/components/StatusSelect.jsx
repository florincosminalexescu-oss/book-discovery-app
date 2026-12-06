import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import { STATUSES } from '../context/readingListReducer'

export default function StatusSelect({ value, onChange, size = 'medium' }) {
  return (
    <TextField
      select
      label="Status"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      size={size}
      fullWidth
    >
      {STATUSES.map((status) => (
        <MenuItem key={status.value} value={status.value}>
          {status.label}
        </MenuItem>
      ))}
    </TextField>
  )
}