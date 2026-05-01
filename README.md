📚 Interactive Book Showcase (React App)

📌 Overview

The Interactive Book Showcase is a React-based web application that allows users to explore books using a public API. Users can search for books, view detailed information, and manage their favorite selections with persistent storage.

This project demonstrates practical use of React concepts such as hooks, routing, state management, and API integration.

🎯 Objective

Build a fully functional React application that:

- Fetches book data from an external API
- Displays books in a user-friendly interface
- Provides search and filtering functionality
- Allows users to mark and store favorite books
- Navigates between multiple pages using routing

🚀 Features

📖 Book List Page (/)
- Fetches books using API on component mount
- Displays:
  - Book title
  - Cover image
- Search functionality:
  - Filter by title or author (case-insensitive)
  - Real-time or button-based search
- Handles:
 - Loading state
 - Error state
- Clickable books redirect to detail page

🔍 Book Detail Page (/books/:id)
- Fetches a specific book using its ID
- Displays:
 - Title
 - Author(s)
 - Description
 - Cover image
- Add to Favorites:
 - Stored using localStorage
 - UI updates dynamically based on favorite status
- Includes loading and error handling

⭐ Favorites Page (/favorites)
- Displays all favorited books
- Retrieves saved book IDs from localStorage
- Fetches and renders books similar to the main list

🧩 Reusable Components
- BookCard – displays individual book
- Custom buttons and UI elements
- Modular structure for scalability and maintainability

🧭 Navigation Bar
- Provides links to:
 - Home (/)
 - Favorites (/favorites)
- Implemented using React Router

📂 Project Structure (Suggested)
src/
│── components/
│   ├── BookCard.js
│   ├── Navbar.js
│
│── pages/
│   ├── Home.js
│   ├── BookDetails.js
│   ├── Favorites.js
│
│── App.js
│── index.js

⚙️ Installation & Setup

# Clone repository
git clone <your-repo-link>

# Navigate to project
cd interactive-book-showcase

# Install dependencies
npm install

# Start development server
npm start