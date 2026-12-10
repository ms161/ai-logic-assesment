'use client'

import Image from "next/image"
import { useDispatch, useSelector } from "react-redux"
import { addToCart } from "../store/cartSlice"
import { RootState } from "../store/store"


export interface Product {
    id: string,
    name: string,
    image: string
    price: number,
}

interface ProductCardProps {
    product: Product,

}
const ProductCard = ({ product }: ProductCardProps) => {
    const dispatch = useDispatch()


    return (
        <div>
            <Image src={product.image} width={400} height={400} alt="productImage" />
            <h2>{product.name}</h2>
            <p>{product.price}</p>
            <button
                className="rounded-lg bg-blue-950 p-2 cursor-pointer text-white"
                onClick={() =>{
                     
                    dispatch(addToCart(product))
                }
                }>Add to cart</button>
        </div>
    )
}

export default ProductCard
