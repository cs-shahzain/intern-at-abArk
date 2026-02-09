import ProductList from './components/ProductList'
import AddProduct from './components/AddProduct'
import './App.css'

function App() {

  return (
   <div className="p-5 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-5">Products CRUD App</h1>
      <AddProduct />
      <ProductList />
    </div>
  )
}

export default App
