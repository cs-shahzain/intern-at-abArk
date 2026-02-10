import ProductTable from './components/ProductTable'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Product Data Table
      </h1>
      <div className="max-w-5xl mx-auto bg-white p-4 rounded shadow">
        <ProductTable />
      </div>
    </div>
  )
}

export default App
