import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api/product";

export const fetchProducts = createAsyncThunk(
  "products/allproducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = fetch(`${API_URL}/getproducts`);
      const data = await response.json();

      if (response.ok) {
        throw new Error(data.message) || "ошибка при получеии данных";
      }
      return data;
    } catch (err) {
      return rejectWithValue(err.message)
    }
  },
);

const productSlice = createSlice({
  name:"products", 
  initialState: {
    products:[],
    loading: false,
    error: null
  },
  reducers:{},
  extraReducers:(builder)=>{
    builder
    .addCase(fetchProducts.pending, (state)=>{
      state.loading = true,
      state.error = null
    })
    .addCase(fetchProducts.fulfilled , (state , action )=>{
      state.loading = false,
      state.products =action.payload


    })
    .addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false,
      state.error = action.payload
    })
  }
})

export default productSlice.reducer