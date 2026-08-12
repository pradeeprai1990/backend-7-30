
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from 'js-cookie'
let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;


export const fetchCartbyId = createAsyncThunk("cart/fetchCartbyIdStatus", async () => {
  try {
    let token = Cookies.get("token");


    

    return await axios
      .get(`${apiBaseUrl}cart/view-cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => res.data)
      .then((finalRes) => finalRes.data);
  } catch (err) {
    return [];
  }
});
//Token
//API

const mycart = createSlice({
  name: "cart",
  initialState: {
    cart: [],
  },
  extraReducers:(builder)=>{
    builder.addCase(fetchCartbyId.fulfilled, (state, action) => {
      // Add user to the state array
      //action.payload  createAsyncThunk  API Data
       state.cart=action.payload
    })
  }
});

export const { addToCart, deleteCart, changeQty } = mycart.actions;
export default mycart.reducer;
