
import { createSlice } from "@reduxjs/toolkit";

const userslice = createSlice({
  name: "user",
  initialState: {
    userData: null,
    image: null,
    isLoading: true,
    geminiRes: null
  },
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload
    },
    setImage: (state, action) => {
      state.image = action.payload
    },
    setIsLoading: (state, action) => {
      state.isLoading = action.payload
    },
    setGeminiRes: (state, action) => {
      state.geminiRes = action.payload
    }
  }
})

export const { setUserData, setImage, setIsLoading, setGeminiRes } = userslice.actions

export default userslice.reducer
