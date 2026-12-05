# Book Discovery App

Book Discovery App is a React web application that helps readers explore books using the Open Library API and keep track of what they want to read.

## Purpose

The application is used by people who want to read books and discover new ones. They can search for books, see more information about a book, save books to a reading list depending on what they want to do with them (Want to Read, Reading, or Finished), and add ratings and private notes.

## Features

- Search for books by title, author, or subject
- Browse search results page by page (pagination)
- View book details: cover, authors, first publication year, and number of editions
- Fallback content when a book has no cover or missing information
- Save books to a reading list with three statuses: Want to Read, Reading, or Finished
- Change a book's status or remove it from the list
- Rate books and add private notes
- Reading list, ratings, and notes are saved in localStorage


## Setup

**Prerequisites:** Node.js 22.12 or newer and npm.

1. Clone the repository:
   `git clone https://github.com/florincosminalexescu-oss/book-discovery-app.git`
2. Go to the project folder:
   `cd book-discovery-app`
3. Install the dependencies:
   `npm install`
4. Start the development server:
   `npm run dev`
5. Open the local address shown in the terminal (usually `http://localhost:5173`).



## Scripts

- `npm run dev` – starts the development server with live reload
- `npm run build` – creates an optimized production build in the `dist/` folder
- `npm run preview` – serves the production build locally for testing
- `npm run lint` – checks the code for errors and bad practices with Oxlint


## Data Source

- [Open Library Search API](https://openlibrary.org/dev/docs/api/search) – book search results
- [Open Library Covers API](https://openlibrary.org/dev/docs/api/covers) – book cover images
- No API key is required. Requests are limited, so searches run only when the user submits the form.
- The reading list, ratings, and notes are stored locally in the browser using `localStorage`.


## Known Limitations

- The reading list, ratings, and notes are stored only in the current browser's `localStorage`. They are not synced across devices or browsers and are lost if the browser data is cleared.
- The app depends on the Open Library API. If the API is unavailable or there is no internet connection, search will not work and an error message is shown.
- Open Library data is incomplete for some books (missing covers, authors, or years). Fallback content is shown instead.
- The API has rate limits, so very frequent searches may be temporarily rejected.
- Search supports only title, author, or subject. There are no advanced filters.