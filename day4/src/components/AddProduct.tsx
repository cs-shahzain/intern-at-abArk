import { useState } from "react"
import { useAddProduct } from "../hooks/useProducts"

const AddProduct = () => {
    const [title,setTitle]=useState("")
    const [description,setDescription]=useState("")
    const [price,setPrice]=useState<number |"">("")
    const addProduct=useAddProduct();

    function handleSubmit(e: React.FormEvent){
        e.preventDefault();
        addProduct.mutate({
            title,
            description,
            price:Number(price),
        })
        setTitle("")
        setDescription("")
        setPrice("")

    }
  return (
    <form onSubmit={handleSubmit}>
       <h2 className="text-lg font-semibold text-gray-800">Add Product</h2>

<input
  type="text"
  placeholder="Enter title of the product"
  value={title}
  required
  onChange={(e) => setTitle(e.target.value)}
  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
/>

<h2 className="text-sm font-medium text-gray-700">Description</h2>
<textarea
  placeholder="Enter description about the product"
  rows={3}
  required
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
/>

<h2 className="text-sm font-medium text-gray-700">Price</h2>
<input
  type="number"
  placeholder="Enter price"
  value={price}
  required
  onChange={(e) =>
    setPrice(e.target.value === "" ? "" : Number(e.target.value))
  }
  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
/>

<button
  type="submit"
  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-medium transition"
>
  Submit
</button>

    </form>
  )
}

export default AddProduct