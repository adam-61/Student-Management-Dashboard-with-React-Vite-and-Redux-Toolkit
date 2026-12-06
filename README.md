# Student Management Dashboard

A Student Management Dashboard built with **React**, **Vite**, and **Redux Toolkit**. It manages student data in a global Redux store and loads initial data from a public API using `createAsyncThunk`.

## Features

- **Add** a new student (Student ID, Name, Email, Department, Semester)
- **View** all students in a list
- **Update** existing student information
- **Delete** a student, with a confirmation dialog
- **Search** students by name
- **Filter** students by department
- **Pagination** (5 students per page)
- **Duplicate Student ID validation** in the form
- **API integration** with loading and error states (including a "Try Again" button)
- **Global state management** with Redux Toolkit, with no prop drilling

## Technologies Used

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React-Redux](https://react-redux.js.org/)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (public mock API)
- CSS

## Installation

**Prerequisites:** Node.js 18 or later and npm.

```bash
# 1. Clone the repository
git clone https://github.com/adam-61/Student-Management-Dashboard-with-React-Vite-and-Redux-Toolkit
cd student-management-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### Other scripts

```bash
npm run build     # Create a production build
npm run preview   # Preview the production build locally
```

## Project Structure

```
src/
├── app/
│   └── store.js                  # Redux store (configureStore)
├── features/
│   └── students/
│       ├── studentSlice.js       # Slice, reducers, and async thunk
│       └── studentAPI.js         # API fetch helper and department list
├── components/
│   ├── StudentList.jsx           # List, pagination, delete, reload
│   ├── StudentForm.jsx           # Add / edit form
│   └── StudentSearch.jsx         # Search and department filter
├── App.jsx
└── main.jsx                      # Provider setup
```

## How It Works

- **State:** `studentSlice` holds the student list, request status (`idle`, `loading`, `succeeded`, `failed`), error message, search query, department filter, current page, and the student being edited.
- **Async data:** `fetchStudents` is created with `createAsyncThunk` and handled through the `pending`, `fulfilled`, and `rejected` cases in `extraReducers`.
- **Components:** Each component reads state with `useSelector` and updates it with `useDispatch`.

## Notes on the API and Mock Data

- Student records are fetched from `https://jsonplaceholder.typicode.com/users`. The response is mapped to sample student data (names, emails, departments, semesters), because the API does not provide student-specific fields.
- Clicking **Reload API Data** fetches the data again and replaces the current in-memory list, so any students added or edited locally are reset.
- Data is not persisted. Refreshing the page reloads it from the API.

## Redux DevTools

Install the [Redux DevTools extension](https://github.com/reduxjs/redux-devtools) for your browser, open the app, and use the Redux tab to inspect dispatched actions (such as `students/fetchStudents/pending` and `students/fetchStudents/fulfilled`) and state changes.



![Student Dashboard](screenshots/student-dashboard.png)