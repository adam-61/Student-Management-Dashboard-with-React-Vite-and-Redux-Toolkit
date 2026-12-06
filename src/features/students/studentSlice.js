import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchStudentsAPI } from './studentAPI'

export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async () => {
    const data = await fetchStudentsAPI()
    return data
  },
)

const initialState = {
  items: [],
  status: 'idle',
  error: null,
  searchQuery: '',
  departmentFilter: 'All',
  editingStudent: null,
  currentPage: 1,
  confirmationMessage: '',
}

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent: (state, action) => {
      const newStudent = {
        id: crypto.randomUUID(),
        ...action.payload,
      }
      state.items.unshift(newStudent)
      state.currentPage = 1
      state.confirmationMessage = `Student "${newStudent.name}" has been added.`
    },
    updateStudent: (state, action) => {
      const updated = action.payload
      const index = state.items.findIndex((s) => s.id === updated.id)
      if (index !== -1) {
        state.items[index] = updated
      }
      state.editingStudent = null
      state.confirmationMessage = `Student "${updated.name}" has been updated.`
    },
    deleteStudent: (state, action) => {
      const id = action.payload
      const target = state.items.find((s) => s.id === id)
      state.items = state.items.filter((s) => s.id !== id)
      if (state.editingStudent && state.editingStudent.id === id) {
        state.editingStudent = null
      }
      state.confirmationMessage = target
        ? `Student "${target.name}" has been deleted.`
        : 'Student has been deleted.'
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
      state.currentPage = 1
    },
    setDepartmentFilter: (state, action) => {
      state.departmentFilter = action.payload
      state.currentPage = 1
    },
    setEditingStudent: (state, action) => {
      state.editingStudent = action.payload
      state.confirmationMessage = `Editing "${action.payload.name}". Update the details in the form above.`
    },
    clearEditingStudent: (state) => {
      state.editingStudent = null
      state.confirmationMessage = ''
    },
    clearConfirmationMessage: (state) => {
      state.confirmationMessage = ''
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = 'loading'
        state.error = null
        state.confirmationMessage = ''
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'Something went wrong.'
      })
  },
})

export const {
  addStudent,
  updateStudent,
  deleteStudent,
  setSearchQuery,
  setDepartmentFilter,
  setEditingStudent,
  clearEditingStudent,
  clearConfirmationMessage,
  setCurrentPage,
} = studentSlice.actions

export default studentSlice.reducer
