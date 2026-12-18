import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
    name: "cart",
    initialState: [], 
    reducers: {
        addToCart: (state, action) => {
           let existingItem = state.find( item => item.name === action.payload.name)
            if(existingItem)
            {   existingItem.quantity += 1; 
            }
            else{
                let finalObject = {...action.payload,quantity:1};
                state.push(finalObject);
            }
        },
        removeFromCart: (state, action) => {
          let itemindex = state.findIndex(
            (item) => item.name === action.payload.name
          );
          if (itemindex != -1) {
            state.splice(itemindex, 1);
          }
        },
        incrementCart: (state, action) => {
          let item = state.find(
            (item) => item.name === action.payload.name
          );
          if (item) {
            item.quantity += 1;
          }
        },
        decrementCart: (state, action) => {
          let itemindex = state.findIndex(
            (item) => item.name === action.payload.name
          );
          if (itemindex !== -1) {
            if (state[itemindex].quantity > 1) {
              state[itemindex].quantity -= 1;
            } else {
              state.splice(itemindex, 1);
            }
          }
        },
        clearCart: (state)=>(
          state =  [] 
        )
    }
});

export const {addToCart, removeFromCart,incrementCart,decrementCart,clearCart} = cartSlice.actions; 

//Export the slice then imported by store 
export default cartSlice.reducer;