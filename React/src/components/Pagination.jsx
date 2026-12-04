
import { useState } from 'react'

function Pagination() {

  const students = [
    "Anu", "Rahul", "Meera", "Arun",
    "John", "Sara", "Akhil", "Neha",
    "Ravi", "Diya", "Nikhil", "Maya"
  ]

  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 4

  const startIndex = (currentPage - 1) * itemsPerPage

  const currentStudents = students.slice(
    startIndex,
    startIndex + itemsPerPage
  )

  const totalPages = Math.ceil(students.length / itemsPerPage)

  return (
    <div>

      <h2>Student List</h2>

      {currentStudents.map((student, index) => (
        <p key={index}>{student}</p>
      ))}

      <br />
      <button
        className='btn'
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Previous
      </button>

      <span> Page {currentPage} of {totalPages} </span>

      <button 
        className='btn'
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>

    </div>
  )
}

export default Pagination
