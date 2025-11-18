import { configureStore } from '@reduxjs/toolkit'
import passwordReducer from './password/passwordSlice'

export const store = configureStore({
  reducer: {
    password: passwordReducer,
  },
})