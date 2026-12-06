import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { DEPARTMENTS } from '../features/students/studentAPI'
import {
  addStudent,
  clearEditingStudent,
  updateStudent,
} from '../features/students/studentSlice'

const emptyForm = {
  studentId: '',
  name: '',
  email: '',
  department: DEPARTMENTS[0],
  semester: '1',
}

function StudentFormFields({ editingStudent }) {
  const dispatch = useDispatch()
  const students = useSelector((state) => state.students.items)

  const [formData, setFormData] = useState(() =>
    editingStudent
      ? {
          studentId: editingStudent.studentId,
          name: editingStudent.name,
          email: editingStudent.email,
          department: editingStudent.department,
          semester: editingStudent.semester,
        }
      : emptyForm,
  )
  const [formError, setFormError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()

    const trimmedStudentId = formData.studentId.trim()
    const trimmedName = formData.name.trim()
    const trimmedEmail = formData.email.trim()

    if (
      !trimmedStudentId ||
      !trimmedName ||
      !trimmedEmail ||
      !formData.department.trim() ||
      !formData.semester.trim()
    ) {
      setFormError('Please fill in all fields.')
      return
    }

    const isDuplicateId = students.some(
      (student) =>
        student.studentId.toLowerCase() === trimmedStudentId.toLowerCase() &&
        (!editingStudent || student.id !== editingStudent.id),
    )

    if (isDuplicateId) {
      setFormError('A student with this Student ID already exists.')
      return
    }

    if (editingStudent) {
      const confirmed = window.confirm(
        `Are you sure you want to update ${trimmedName}?`,
      )
      if (!confirmed) {
        return
      }

      dispatch(
        updateStudent({
          id: editingStudent.id,
          studentId: trimmedStudentId,
          name: trimmedName,
          email: trimmedEmail,
          department: formData.department,
          semester: formData.semester,
        }),
      )
    } else {
      dispatch(
        addStudent({
          studentId: trimmedStudentId,
          name: trimmedName,
          email: trimmedEmail,
          department: formData.department,
          semester: formData.semester,
        }),
      )
    }

    setFormData(emptyForm)
    setFormError('')
  }

  function handleCancel() {
    dispatch(clearEditingStudent())
    setFormData(emptyForm)
    setFormError('')
  }

  return (
    <div className="card">
      <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>

      {formError && <p className="error-text">{formError}</p>}

      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="studentId">Student ID</label>
          <input
            id="studentId"
            name="studentId"
            type="text"
            placeholder="e.g. STU-120"
            value={formData.studentId}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Full name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="student@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="semester">Semester</label>
          <select
            id="semester"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? 'Update Student' : 'Add Student'}
          </button>
          {editingStudent && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

function StudentForm() {
  const editingStudent = useSelector((state) => state.students.editingStudent)

  return (
    <StudentFormFields
      key={editingStudent ? editingStudent.id : 'new'}
      editingStudent={editingStudent}
    />
  )
}

export default StudentForm
