import { useDispatch, useSelector } from 'react-redux'
import { DEPARTMENTS } from '../features/students/studentAPI'
import {
  setDepartmentFilter,
  setSearchQuery,
} from '../features/students/studentSlice'

function StudentSearch() {
  const dispatch = useDispatch()
  const searchQuery = useSelector((state) => state.students.searchQuery)
  const departmentFilter = useSelector(
    (state) => state.students.departmentFilter,
  )

  return (
    <div className="card search-bar">
      <div className="search-field">
        <label htmlFor="search">Search by Name</label>
        <input
          id="search"
          type="text"
          placeholder="Type student name..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
      </div>

      <div className="filter-field">
        <label htmlFor="department-filter">Filter by Department</label>
        <select
          id="department-filter"
          value={departmentFilter}
          onChange={(e) => dispatch(setDepartmentFilter(e.target.value))}
        >
          <option value="All">All Departments</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default StudentSearch
