# Book Discovery App – Project Plan

## 1. Initial Idea

A React web application where readers can search for books using the Open Library API, open a book to see its details, and keep a personal reading list with statuses, ratings, and private notes.

## 2. Scope

**In scope:**
- Search by title, author, or subject, with pagination
- Book details page with cover, authors, first publication year, and number of editions
- Fallback content for missing covers or information
- Reading list with three statuses: Want to Read, Reading, Finished
- Ratings and private notes for saved books
- Data saved in `localStorage`

**Out of scope:**
- User accounts, login, or syncing between devices
- Custom backend or database
- Advanced search filters (year, language, etc.)
- Notes and ratings for books that are not saved

## 3. User Journey

1. The user opens the app and sees a search bar.
2. The user chooses a search type (title, author, or subject), types a term, and submits the search.
3. The app shows a page of results; the user can move between pages.
4. The user clicks a book to open its details page.
5. The user saves the book to the reading list with the status "Want to Read".
6. Later, the user opens the reading list, changes the status to "Reading", and then to "Finished".
7. The user adds a rating and a private note to the finished book.

## 4. Application Structure

### Routes

| Path | Screen | Description |
|---|---|---|
| `/` | Search | Search form and paginated results |
| `/books/:workId` | Book details | Book information, save button; status, rating, and note if saved |
| `/reading-list` | Reading list | Saved books with status and rating; change status or remove |
| `*` | Not found | Message and link back to search |

The search type, search term, and page number are stored in the URL query string (for example `/?type=author&q=tolkien&page=3`), so the Back button, page refresh, and shared links keep the same results.

### Design decisions

- Only saved books can have a rating and a note. The rating and note are part of the reading list entry, not a separate list.
- Books are identified by their Open Library work key (for example `OL82563W`), not by title, because titles are not unique.
- A search request is sent only when the user submits the form, not on every key press, to respect the API rate limits.

### Components

**Route screens:**
- `SearchPage` – search form, results, pagination
- `BookDetailsPage` – full book information and reading list controls
- `ReadingListPage` – saved books filtered by status
- `NotFoundPage` – message and link back to search

**Reusable components:**
- `Layout` – app bar with navigation, renders the current page with `<Outlet />`
- `SearchBar` – controlled form with search type and search term
- `BookCard` – book summary used in search results and in the reading list
- `BookCover` – cover image with a generic fallback image
- `StatusSelect` – select for Want to Read / Reading / Finished
- `RatingNoteForm` – rating (1–5) and private note with validation
- `StatusMessage` – loading, error, and empty states

### State

| Data | Location | Reason |
|---|---|---|
| Reading list | `ReadingListContext` with `useReducer`, persisted in `localStorage` | shared by several pages |
| Search type, term, page | URL query string (`useSearchParams`) | Back button, refresh, shareable links |
| Search results, loading, error | local in `SearchPage` via `useFetch` | used only by the search page |
| Search input text | local in `SearchBar` | sent to the URL only on submit |
| Book details | local in `BookDetailsPage` via `useFetch` | used only by the details page |

**Custom Hooks:** `useFetch` (API requests with loading and error state, request cancellation) and `useLocalStorage` (value synced with `localStorage`).

**Reducer actions:** add book, remove book, change status, set rating, set note.

## 5. Data Model

Raw Open Library search results are converted into a smaller internal model, so components work with clean and predictable data.

### Book

| Field | Type | Example | Missing value |
|---|---|---|---|
| `id` | string | `"OL82563W"` (work key without `/works/`) | always present |
| `title` | string | `"Harry Potter and the Philosopher's Stone"` | `"Untitled"` |
| `authors` | string[] | `["J. K. Rowling"]` | `[]` |
| `firstPublishYear` | number | `1997` | `null` |
| `editionCount` | number | `350` | `null` |
| `coverId` | number | `10521270` | `null` (generic cover image is shown) |

Missing numbers are stored as `null`, and components decide what to display (for example "Unknown year"). The cover image URL is built from `coverId` in one helper function.

### Reading list entry

A reading list entry contains all Book fields plus:

| Field | Values | Initial value |
|---|---|---|
| `status` | `"want-to-read"`, `"reading"`, `"finished"` | `"want-to-read"` |
| `rating` | number from 1 to 5, or `null` | `null` |
| `note` | string | `""` |
| `addedAt` | timestamp (number) | time of saving |

The reading list is an array of entries stored in `localStorage` under the key `"readingList"`.

## 6. Data Source

- **Open Library Search API** (`https://openlibrary.org/search.json`) – search by title, author, or subject, with `page` and `limit` for pagination. Only the needed fields are requested with the `fields` parameter.
- **Open Library Covers API** (`https://covers.openlibrary.org/b/id/{coverId}-M.jpg`) – cover images.
- **Open Library Works API** (optional) – extra details such as the description on the details page.
- No API key is required. The API has rate limits, so requests are sent only on submit and pagination.
- User data (reading list, ratings, notes) is stored in `localStorage`.

## 7. Interface Plan

- Built with Material UI, using a custom theme (colors, typography, rounded corners).
- **Layout:** an app bar at the top with the app name and links to Search and Reading List.
- **Search page:** search type select and text field in one row on desktop, stacked on mobile; results shown as a grid of book cards; pagination below the results.
- **Book card:** cover, title, authors, and first publication year; clicking opens the details page.
- **Details page:** large cover next to the book information on desktop, stacked on mobile; a "Save to reading list" button, or status, rating, and note controls if the book is saved.
- **Reading list page:** tabs or a filter for All / Want to Read / Reading / Finished; each card shows the status and rating, with a remove button.
- **Feedback:** loading indicators while fetching, error messages with a retry option, empty-state messages, and a snackbar after saving or removing a book.
- **Responsive:** mobile-first layout using Material UI breakpoints and Grid.

## 8. Accessibility Plan

- Every form field has a visible label, not only placeholder text.
- Icon-only buttons have an `aria-label`.
- Cover images have meaningful `alt` text (for example "Cover of {title}"); the fallback image has a suitable `alt` text.
- Logical heading structure: one `h1` per page, then `h2` for sections.
- All actions can be done with the keyboard (forms, buttons, pagination, status select, rating).
- Navigation is in a `nav` element with an `aria-label`.
- Error and validation messages are shown as text, not only by color.
- Sufficient color contrast in the theme.

## 9. Testing Plan

**Manual tests:**
- Search by title, author, and subject returns results.
- Pagination moves between pages and updates the URL.
- Back button and page refresh keep the search results.
- A search with no results shows the empty state.
- A network error (for example offline mode in DevTools) shows the error state.
- Books without a cover or author show fallback content.
- Saving, changing status, rating, adding a note, and removing a book work and persist after refresh.
- Rating and note validation works.
- An unknown URL shows the Not found page; an invalid book ID shows an error on the details page.
- Keyboard-only navigation works on all pages.
- Layout works on mobile and desktop widths.

**Final checks:**
- `npm run lint` shows no errors.
- `npm run build` succeeds and `npm run preview` works.
- A fresh clone works with `npm install` and `npm run dev`.
- No console errors.

## 10. Task Breakdown

1. Project setup: Vite, dependencies, Git, folder structure, remove starter files
2. Material UI theme and layout with navigation
3. Routes with empty pages and Not found page
4. API helper and data transformation function
5. `useFetch` custom Hook
6. Search page: search form, results, loading/error/empty states
7. Pagination and search parameters in the URL
8. Book details page with fallback content
9. Reading list: reducer, Context, `useLocalStorage`
10. Status, rating, and note controls with validation
11. Reading list page with filtering
12. Accessibility and responsive review
13. README, screenshots, final checks

## 11. Changes During Development

- The reading list uses `readingListReducer` (a pure reducer function) together with the `useLocalStorage` hook, instead of `useReducer`. The reducer handles all changes in one place, and `useLocalStorage` saves the result, so no extra Effect is needed for persistence.
- The Works API was not used. The details page loads the book with the Search API by work key, so the same transformation function is reused. Book descriptions are not shown.
- The fallback cover is a book icon on a grey background instead of a generic image file, so no extra asset is needed.
- Error messages do not include a retry button; the user can search again or reload the page.

## 12. Completion Evidence

### Desktop

**Search results with pagination**

![Search page on desktop](screenshots/desktop-search.png)

**Book details with status, rating, and note**

![Book details page on desktop](screenshots/desktop-details.png)

**Reading list filtered by status**

![Reading list page on desktop](screenshots/desktop-reading-list.png)

### Mobile

**Search results**

![Search page on mobile](screenshots/mobile-search.png)
