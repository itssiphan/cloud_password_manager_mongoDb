import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  passwords: [],
  loading: false,
  error: null
}

export const passwordSlice = createSlice({
  name: 'password',
  initialState,
  reducers: {
    // Add new password
    addPassword: (state, action) => {
      state.passwords.push(action.payload)
    },
    // Edit password
    editPassword: (state, action) => {
      const { id, updates } = action.payload
      const index = state.passwords.findIndex(p => p.id === id)
      if (index !== -1) {
        state.passwords[index] = { ...state.passwords[index], ...updates }
      }
    },
    // Delete password
    deletePassword: (state, action) => {
      state.passwords = state.passwords.filter(p => p.id !== action.payload)
    },
    // Set all passwords (for localStorage sync)
    setPasswords: (state, action) => {
      state.passwords = action.payload
    },
    // Toggle password visibility
    togglePasswordVisibility: (state, action) => {
      const { id, isVisible } = action.payload
      const password = state.passwords.find(p => p.id === id)
      if (password) {
        password.isVisible = isVisible
      }
    }
  }
})

// Action creators
export const { 
  addPassword, 
  editPassword, 
  deletePassword, 
  setPasswords, 
  togglePasswordVisibility 
} = passwordSlice.actions

export default passwordSlice.reducer