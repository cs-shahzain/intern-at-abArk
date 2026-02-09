import { useDeleteProduct, useProducts } from "../hooks/useProducts"
import type { product } from "../product";
import Loader from "./Loader";

const ProductList = () => {
    const deleteProduct=useDeleteProduct();
    const {data,isLoading ,error}=useProducts();
    if(isLoading) return <Loader></Loader>
    if(error) return <p>Error Laoding Products</p>
  return (
    <div> <div className="max-w-xl mx-auto p-5 bg-white shadow-md rounded-lg">
  <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">
    Products List
  </h2>

  <ul className="space-y-3">
    {data.map((p: product) => (
     <li
  key={p.id}
  className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition flex flex-col gap-2"
>
  <h3 className="text-lg font-semibold text-gray-800">{p.title}</h3>

  <p className="text-sm text-gray-600 line-clamp-2">
    {p.description}
  </p>

  <div className="flex justify-between items-center mt-2">
    <span className="text-green-600 font-bold text-lg">${p.price}</span>
    <button className="bg-red-500 text-white px-2 rounded" onClick={()=>{deleteProduct.mutate(p.id)}}>Delete</button>

   
  </div>
</li>

    ))}
  </ul>

  {data.length === 0 && (
    <p className="text-center text-gray-500 mt-4">No products available.</p>
  )}
</div>
</div>
  )
}

export default ProductList