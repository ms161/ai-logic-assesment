import { createSlice } from "@reduxjs/toolkit";
import { Product } from "../components/ProductCard";

interface CartItem extends Product {
    quantity: number,
}

interface cartState {
    items: CartItem[],
    totalQuantity:number,
    totalPrice:number,
}

const initialState: cartState = {
    items: [],
    totalQuantity:0,
    totalPrice:0,
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.items.find((item) => item.id === action.payload.id)
            if (existingItem) {
                existingItem.quantity += 1
            }
            else {
                state.items.push({
                    ...action.payload,
                    quantity: 1
                })
            }
            

        },
        increaseQuantity: (state, action) => {
            const item = state.items.find((item) => item.id === action.payload.id)
            if(item){
                item.quantity+=1
            }

        },
          decreaseQuantity: (state, action) => {
            const item = state.items.find((item) => item.id === action.payload.id)
            if(item && item.quantity>1){
                item.quantity-=1
            }
        
        },
        clearCart:(state)=>{
            state.items=[]
        },
        updateCartTotals:(state)=>{
            state.totalQuantity=state.items.reduce((total,item)=>total+item.quantity,0)
            state.totalPrice=state.items.reduce((total,item)=>total+item.price*item.quantity,0)
        }
    }
})

export const { addToCart,increaseQuantity,decreaseQuantity } = cartSlice.actions

export default cartSlice.reducer