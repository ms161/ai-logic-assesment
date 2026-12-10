'use client'
import { decreaseQuantity, increaseQuantity } from '@/app/store/cartSlice'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../store/store'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Product } from '../components/ProductCard'
const CartPage = () => {
   const cartItems=useSelector((state:RootState)=>state.cart.items)
   
   const router=useRouter()
   const dispatch=useDispatch()

   const handleIncrease=(product: Product )=>{
    dispatch(increaseQuantity(product))
   }

     const handledecrease=(product: Product )=>{
    dispatch(decreaseQuantity(product))
   }

    return (
        <div className='space-y-3 '>
            <button  className="bg-blue-950 p-2 rounded-lg text-white cursor-pointer" onClick={()=>router.back()}>Back</button>

            {
                cartItems?.map((item)=>{
                    return <div key={item.id}>
                        <Image height={200} width={200} src={item.image} alt="" />
                        <h2>{item.name}</h2>
                        <p> Price:{item.price}</p>
                        <div className='flex gap-2'>

                        <p>Quantity</p>
                        <button
                         onClick={()=>handledecrease(item)}

                         className='rounded-lg cursor-pointer text-white p-4 bg-red-950 w-8 h-8 flex items-center justify-center'>-</button>
                        {item.quantity}
                        <button
                         onClick={()=>handleIncrease(item)}
                        className='rounded-lg cursor-pointer p-4 bg-blue-950 w-8 h-8  flex items-center justify-center  text-white'>+</button>
                        </div>

                    </div>
                })
            }

        
        </div>
    )
}

export default CartPage
