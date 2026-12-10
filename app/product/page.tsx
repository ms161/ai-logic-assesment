'use client'
import { useRouter } from "next/navigation"
import { isLoggedInKey } from "../constants"
import { useFetch } from "../hooks/useFetch"
import ProductCard, { Product } from "../components/ProductCard"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../store/store"

const ProductPage = () => {
     const {data,error,loading} = useFetch<Product[]>('https://jsonfakery.com/products/paginated')
         const cartItem = useSelector((state: RootState) => state.cart.items)

    
    const route=useRouter()
    const handleLogout=()=>{
        localStorage.removeItem(isLoggedInKey)
        route.replace('./login')

    }

    const onAddToCart=()=>{

    }
    return (
        <>
       {loading && <p>Loading...</p>}
       <div className="p-2">
        <button 
        onClick={()=>route.push('/cart')}
         className="bg-blue-950 p-2 rounded-lg text-white cursor-pointer">
            My Cart {cartItem.length}
            </button>
       </div>
        <div className="grid p-2 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {
            data?.map((product)=>{
                return <ProductCard
                key={product.id}
                product={product}
                />
            })
        }
        
        </div>
        </>
    )
}

export default ProductPage
