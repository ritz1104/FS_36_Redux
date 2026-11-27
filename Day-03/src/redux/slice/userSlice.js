import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'

export const userAsync = createAsyncThunk("users/getUses",async ()=>{
    //api logic'
    const res = await axios.get("https://dummyjson.com/users")
   
    return res.data
})

const userSlice = createSlice({
    name:"users",
    initialState:{
        user:[],
        loading:false,
        errors:null
    },
    extraReducers:(builder)=>{
        builder.addCase(userAsync.fulfilled,(state,action)=>{
            state.user = action.payload
            state.loading = false
        }).addCase(userAsync.rejected,(state,action)=>{
            state.loading =true
            state.errors = action.error
        }).addCase(userAsync.pending,(state,action)=>{
            state.loading = true
        })
    }
})

export default userSlice.reducer