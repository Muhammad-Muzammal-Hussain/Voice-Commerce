import { createSlice } from "@reduxjs/toolkit"
import toast  from "react-hot-toast"
const initialState={
    cartState:false,
    cartItems:localStorage.getItem('cart')? JSON.parse(localStorage.getItem('cart')):[]
}

const CartSlice=createSlice({
    initialState,
    name:"cart",
    reducers:{
        setOpenmyCart:(state,action)=>{
            state.cartState=action.payload.cartState
        },
        setClosemyCart:(state,action)=>{
            state.cartState=action.payload.cartState
        },
        setAddItemtoCart:(state,action)=>{
            const itemIndex=state.cartItems.findIndex((item)=>item.id===action.payload.id)
            if(itemIndex>=0){
                state.cartItems[itemIndex].cartQuantity +=1;
                toast.success('Item Quantity Increased')
            }else{
                const item={...action.payload,cartQuantity:1}
                state.cartItems.push(item)
                toast.success(`${action.payload.title} added to cart`)
            }
            localStorage.setItem('cart',JSON.stringify(state.cartItems))
        },
        setRemoveItem:(state,action)=>{
            const items=state.cartItems.filter((item)=>{
                return item.id!==action.payload.id
            })
            state.cartItems=items
            localStorage.setItem("cart", JSON.stringify(state.cartItems));
            toast.success(`${action.payload.title} removed from cart`)
        },
        setIncreaseItem:(state,action)=>{
            const itemIndex=state.cartItems.findIndex((item)=>{
                return item.id===action.payload.id
            })
            if(itemIndex>=0){
                state.cartItems[itemIndex].cartQuantity +=1
                toast.success(`Item Quantity Increased`)
            }
            localStorage.setItem('cart',JSON.stringify(state.cartItems))

        },
        setDecreaseItem:(state,action)=>{
            const itemIndex=state.cartItems.findIndex((item)=>{
                return item.id===action.payload.id
            })
            if(state.cartItems[itemIndex].cartQuantity>1){
                state.cartItems[itemIndex].cartQuantity -=1
                toast.success(`Item Quantity Decreased`)
            }
            localStorage.setItem('cart',JSON.stringify(state.cartItems))

        },
        setClearItems:(state,action)=>{
            state.cartItems=[]
            toast.success(`Items Cleared`)
            localStorage.setItem('cart',JSON.stringify(state.cartItems))
        },
        setTotalamount:(state,action)=>{
            let {totalAmount,totalQuantity}=state.cartItems.reduce((cartTotal,cartItem)=>{
           const{price,cartQuantity}=cartItem;
           const totalPrice=price * cartQuantity;

           cartTotal.totalAmount+=totalPrice
           cartTotal.totalQuantity+=cartQuantity
           return cartTotal;
            },{
                totalAmount:0,
                totalQuantity:0,
            });
            state.cartTotalAmount=totalAmount;
            state.totalCartQUantity=totalQuantity
        },


    },
})
export const{setClosemyCart,setOpenmyCart,setAddItemtoCart,setRemoveItem,setDecreaseItem,setIncreaseItem,setClearItems,setTotalamount}=CartSlice.actions;
export const selectMycartState=(state)=> state.cart.cartState;
export const setCartItems=(state)=> state.cart.cartItems;
export const selectTotalAmount=(state)=>state.cart.cartTotalAmount
export const selectTotalQuantity=(state)=>state.cart.totalCartQUantity
   

export default CartSlice.reducer