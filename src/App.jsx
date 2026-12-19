import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'


function App() {
  const [student, setstudent] = useState([])
  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('') //here in parameter is the initial value which will be updated onwards
  const [isEdit, setidEdit] = useState(false)
  const [editId, seteditId] = useState('')

  function setStudentValues(newId, newName, newCourse) {
    setId(newId)
    setName(newName)
    setCourse(newCourse)
    setidEdit(true)
    seteditId(newId)
  }
  const BASE_URL = "https://studentmanagement-backend-8x86.onrender.com"
  async function fetchAllStudents() {
    const responce = await axios.get(`${BASE_URL}/student`)
    const result = responce.data
    setstudent(result)
  }


  function editdata(s) {
    setStudentValues(s.id, s.name, s.course)
    setidEdit(true)
  }

  // useEffect(function, array)
  useEffect(() => {
    fetchAllStudents()
  }, [])

  async function submitForm(e) {
    e.preventDefault()
    if (id === '' || !name.trim() || !course.trim()) {
      window.alert('Please fill in ID, Name, and Course')
      return
    }
    const payload = {
      id: Number(id),
      name: name,
      course: course,
    }
    const responce = isEdit
      ? await axios.put(`${BASE_URL}/student/${Number(id)}`, payload)
      : await axios.post(`${BASE_URL}/student`, payload)
    setStudentValues('', '', '')
    setidEdit(false)
    fetchAllStudents()
    const result = responce.data
    console.log(result)
    window.alert(responce.data.detail)
  }


  async function deletedata(s) {
    await axios.delete(`${BASE_URL}/student/${s.id}`)
    fetchAllStudents()
    window.alert('Student deleted successfully')
  }

  return (
    <div className='container'>
      <h1>Student Management System</h1>
      <form className='student-form' >
        <input
          type="number"
          placeholder='ID'
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <input
          type="text"
          placeholder='Name'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder='Course'
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <button type="submit" onClick={submitForm}>{isEdit ? 'UPDATE' : 'SUBMIT'}</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {student.map((s) => {

            return (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td><button className='edit-btn' onClick={() => { editdata(s) }}>Edit</button></td>
                <td><button className='delete-btn' onClick={() => { deletedata(s) }} >Delete</button></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}


export default App