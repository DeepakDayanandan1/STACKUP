
import { useState } from 'react'

function Pagination() {

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 },
    { id: 4, name: "Keyboard", price: 1500 },
    { id: 5, name: "Mouse", price: 800 },
    { id: 6, name: "Monitor", price: 12000 },
    { id: 7, name: "Tablet", price: 25000 },
    { id: 8, name: "Smart Watch", price: 5000 },
    { id: 9, name: "Speaker", price: 3000 },
    { id: 10, name: "Camera", price: 35000 }
  ]

  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const itemsPerPage = 3

  // Search and filter products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )

  // Pagination calculation
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)

  const startIndex = (currentPage - 1) * itemsPerPage

  const displayedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  )

  return (
    <div>
      <h1>Product List</h1>

      <input
        className="search-input"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setCurrentPage(1)
        }}
      />

      {displayedProducts.length > 0 ? (
        displayedProducts.map((product) => (
          <div key={product.id}>
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
          </div>
        ))
      ) : (
        <p>No products found</p>
      )}

      <br /><br />

      <button
        className="btn"
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <span>
        {" "} Page {currentPage} of {totalPages} {" "}
      </span>

      <button
        className="btn"
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage >= totalPages}
      >
        Next
      </button>

    </div>
  )
}

export default Pagination
