export const DEPARTMENTS = [
  'Computer Science',
  'Software Engineering',
  'Electrical Engineering',
  'Business Administration',
  'Mathematics',
]

const bangladeshiStudents = [
  { name: 'Ariful Islam', email: 'ariful.islam@student.edu.bd' },
  { name: 'Nusrat Jahan', email: 'nusrat.jahan@student.edu.bd' },
  { name: 'Tanvir Ahmed', email: 'tanvir.ahmed@student.edu.bd' },
  { name: 'Farhana Akter', email: 'farhana.akter@student.edu.bd' },
  { name: 'Mehedi Hasan', email: 'mehedi.hasan@student.edu.bd' },
  { name: 'Sadia Rahman', email: 'sadia.rahman@student.edu.bd' },
  { name: 'Shakib Al Mahmud', email: 'shakib.mahmud@student.edu.bd' },
  { name: 'Tasnim Tabassum', email: 'tasnim.tabassum@student.edu.bd' },
  { name: 'Rakibul Hossain', email: 'rakibul.hossain@student.edu.bd' },
  { name: 'Mithila Chowdhury', email: 'mithila.chowdhury@student.edu.bd' },
]

export async function fetchStudentsAPI() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')

  if (!response.ok) {
    throw new Error('Failed to fetch students from the server.')
  }

  const users = await response.json()

  return users.map((user, index) => {
    const profile = bangladeshiStudents[index % bangladeshiStudents.length]

    return {
      id: user.id,
      studentId: `STU-${101 + index}`,
      name: profile.name,
      email: profile.email,
      department: DEPARTMENTS[index % DEPARTMENTS.length],
      semester: String((index % 8) + 1),
    }
  })
}
