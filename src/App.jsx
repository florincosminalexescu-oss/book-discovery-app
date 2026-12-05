import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import SearchPage from './pages/SearchPage'
import BookDetailsPage from './pages/BookDetailsPage'
import ReadingListPage from './pages/ReadingListPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<SearchPage />} />
        <Route path="/books/:workId" element={<BookDetailsPage />} />
        <Route path="/reading-list" element={<ReadingListPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}