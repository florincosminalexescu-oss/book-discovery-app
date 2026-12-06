import { useState } from 'react'
import Box from '@mui/material/Box'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import { getCoverUrl } from '../api/openLibrary'

export default function BookCover({ coverId, title, size = 'M', height = 220 }) {
  const [failed, setFailed] = useState(false)
  const url = getCoverUrl(coverId, size)

  if (!url || failed) {
    return (
      <Box
        role="img"
        aria-label={`No cover available for ${title}`}
        sx={{
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'grey.200',
          color: 'grey.500',
        }}
      >
        <MenuBookIcon sx={{ fontSize: 64 }} />
      </Box>
    )
  }

  return (
    <Box
      component="img"
      src={url}
      alt={`Cover of ${title}`}
      loading="lazy"
      onError={() => setFailed(true)}
      sx={{ height, width: '100%', objectFit: 'contain', bgcolor: 'grey.100', display: 'block' }}
    />
  )
}