import { useEffect,useState } from "react"
import {useReactTable, type ColumnDef,getCoreRowModel,flexRender,getSortedRowModel, type SortingState,getFilteredRowModel,getPaginationRowModel} from "@tanstack/react-table";
import type { product } from "../type/product"
const ProductTable = () => {
//states 
    const [data,setData]=useState<product[]>([])
    const [sorting,setSorting]=useState<SortingState>([])
    const [globalFilter,setGlobalFilter]=useState("")


    //fetching products
   useEffect(() => {
  fetch("https://dummyjson.com/products")
    .then(res => res.json())
    .then(json => {
      const products = json.products.map((p: product) => ({
        id: p.id,
        title: p.title,
        price: p.price,
        category: p.category,
      }));
      setData(products);
    });
}, []);

    //column 
    const columns: ColumnDef<product>[]=[
      {accessorKey:'id', header:'ID'},
      {accessorKey:'title', header:'Name'},

      {accessorKey:'price', header:'Price'},

      {accessorKey:'category', header:'Category'},


    ]

    const table=useReactTable<product>({
      data,
      columns,
      state:{sorting,globalFilter},
      onSortingChange:setSorting,
      onGlobalFilterChange:setGlobalFilter,
      getCoreRowModel: getCoreRowModel(),

      getSortedRowModel: getSortedRowModel(),
       getFilteredRowModel: getFilteredRowModel(),
         getPaginationRowModel: getPaginationRowModel(),

    })
  return (
    <div>
      <h1 className="text-xl font-semibold mb-3">Search Products</h1>

<input
  type="text"
  placeholder="Search..."
  onChange={(e) => setGlobalFilter(e.target.value)}
  className="border border-gray-300 rounded px-3 py-2 my-4 w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
/>

       
      <table className="border-collapse border w-full">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  className="border p-2 cursor-pointer"
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                   
                  
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="border p-2">
                  {cell.getValue() as string}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex gap-2">
    <button
      onClick={() => table.previousPage()}
      className="border px-2 py-1"
       disabled={!table.getCanPreviousPage()}
    >
      Prev
    </button>

    <button
      onClick={() => table.nextPage()}
      className="border px-2 py-1 "
      disabled={!table.getCanNextPage()}
    >
      Next
    </button>

    <span>
      Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
    </span>
  </div>
    </div>
  )
}

export default ProductTable