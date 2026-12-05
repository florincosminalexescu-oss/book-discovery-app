import { Routes, Route } from 'react-router'
import SearchPage from './pages/SearchPage'
import NotFound from './pages/NotFound'
import ReadingList from './pages/ReadingList'
import BookDetails from './pages/BookDetails'



export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/books/:workId" element={<BookDetails />} />
      <Route path="/reading-list" element={<ReadingList />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}