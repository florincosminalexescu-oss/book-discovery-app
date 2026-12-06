import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { readingListReducer } from './readingListReducer'

const ReadingListContext = createContext(null)

export function ReadingListProvider({ children }) {
  const [stored, setStored] = useLocalStorage('readingList', [])
  const entries = Array.isArray(stored) ? stored : []

  function dispatch(action) {
    setStored((current) =>
      readingListReducer(Array.isArray(current) ? current : [], action),
    )
  }

  function getEntry(id) {
    return entries.find((entry) => entry.id === id) ?? null
  }

  const value = { entries, dispatch, getEntry }

  return <ReadingListContext value={value}>{children}</ReadingListContext>
}

export function useReadingList() {
  const context = useContext(ReadingListContext)
  if (!context) {
    throw new Error('useReadingList must be used inside ReadingListProvider')
  }
  return context
}