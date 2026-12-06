import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import StudentSearch from './components/StudentSearch'
import { fetchStudents } from './features/students/studentSlice'
import './App.css'

function App() {
  const dispatch = useDispatch()
  const status = useSelector((state) => state.students.status)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchStudents())
    }
  }, [status, dispatch])

  return (
    <div className="container">
      <header className="header">
        <h1>Student Management Dashboard</h1>
        <p>Manage student records with React and Redux Toolkit</p>
      </header>

      <StudentForm />
      <StudentSearch />
      <StudentList />
    </div>
  )
}

export default App
