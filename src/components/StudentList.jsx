import { useDispatch, useSelector } from 'react-redux'
import {
  clearConfirmationMessage,
  deleteStudent,
  fetchStudents,
  setCurrentPage,
  setEditingStudent,
} from '../features/students/studentSlice'

const ITEMS_PER_PAGE = 5

function StudentList() {
  const dispatch = useDispatch()
  const {
    items,
    status,
    error,
    searchQuery,
    departmentFilter,
    currentPage,
    confirmationMessage,
  } = useSelector((state) => state.students)

  function handleDelete(student) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.name}?`,
    )
    if (confirmed) {
      dispatch(deleteStudent(student.id))
    }
  }

  if (status === 'loading' && items.length === 0) {
    return (
      <div className="card status-box">
        <p>Loading students...</p>
      </div>
    )
  }

  if (status === 'failed' && items.length === 0) {
    return (
      <div className="card status-box">
        <p className="error-text">Error: {error}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => dispatch(fetchStudents())}
        >
          Try Again
        </button>
      </div>
    )
  }

  const filteredStudents = items.filter((student) => {
    const matchesName = student.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
    const matchesDepartment =
      departmentFilter === 'All' || student.department === departmentFilter
    return matchesName && matchesDepartment
  })

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / ITEMS_PER_PAGE),
  )
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE
  const paginatedStudents = filteredStudents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  )

  return (
    <div className="card">
      <div className="list-header">
        <h2>Student List ({filteredStudents.length})</h2>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={status === 'loading'}
          onClick={() => dispatch(fetchStudents())}
        >
          {status === 'loading' ? 'Loading...' : 'Reload API Data'}
        </button>
      </div>

      {confirmationMessage && (
        <div className="confirmation-banner">
          <span>{confirmationMessage}</span>
          <button
            type="button"
            className="close-banner-btn"
            onClick={() => dispatch(clearConfirmationMessage())}
            aria-label="Close message"
          >
            ×
          </button>
        </div>
      )}

      {status === 'loading' && (
        <p className="info-text">Refreshing students...</p>
      )}

      {status === 'failed' && (
        <div className="inline-error">
          <p className="error-text">Error: {error}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch(fetchStudents())}
          >
            Try Again
          </button>
        </div>
      )}

      {paginatedStudents.length === 0 ? (
        <p className="empty-text">No students found.</p>
      ) : (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.studentId}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td>{student.semester}</td>
                    <td className="action-buttons">
                      <button
                        type="button"
                        className="btn btn-edit"
                        onClick={() => dispatch(setEditingStudent(student))}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-delete"
                        onClick={() => handleDelete(student)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              type="button"
              className="btn btn-secondary"
              disabled={safePage === 1}
              onClick={() => dispatch(setCurrentPage(safePage - 1))}
            >
              Previous
            </button>
            <span>
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={safePage === totalPages}
              onClick={() => dispatch(setCurrentPage(safePage + 1))}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default StudentList
