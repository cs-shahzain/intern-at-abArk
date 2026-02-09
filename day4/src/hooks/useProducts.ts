import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {api} from '../api/axios'
import type { product } from "../product"

 export const useProducts=()=>{
    return useQuery({
        queryKey:["products"],
        queryFn:async ()=>{
            const res= await api.get('/products')
            return res.data.products;
        }
    })
}

export const useAddProduct=()=>{
   const queryClient= useQueryClient();
   return useMutation({
    mutationFn:(data:Omit<product,'id'>)=>{return api.post('products/add',data)},
    onSuccess:()=> queryClient.invalidateQueries({queryKey:['products']})
   })
}

export const useUpdateProduct=()=>{
   const queryClient= useQueryClient();
return useMutation({
    mutationFn:(data:product)=>{return api.put(`products/${data.id}`,data)},
    onSuccess:()=>{queryClient.invalidateQueries({queryKey:['products']})},
})

}
export const useDeleteProduct=()=>{
   const queryClient= useQueryClient();
return useMutation({
    mutationFn:(id:number)=>{return api.delete(`products/${id}`)},
    onSuccess:()=>{queryClient.invalidateQueries({queryKey:['products']})},
})

}