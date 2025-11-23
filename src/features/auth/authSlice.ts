import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import api from '../../api/axios'
import { AuthState, User } from '../../types'

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,
  error: null,
}

// Since json-server-auth works with /login and returns { accessToken, user }
export const loginUser = createAsyncThunk(
  'auth/login',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', data)
      localStorage.setItem('token', response.data.accessToken)
      return response.data
    } catch (err: any) {
      let message = 'Login failed'
      if (typeof err.response?.data === 'string') {
        message = err.response.data
      } else if (typeof err.response?.data === 'object') {
        // Handle empty object or object with message
        message = err.response.data.message || err.message || JSON.stringify(err.response.data)
        if (message === '{}') message = 'Server Error (404 Not Found or Invalid Endpoint)'
      }
      return rejectWithValue(message)
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      localStorage.removeItem('token')
    },
    checkAuth: (state) => {
        const token = localStorage.getItem('token')
        state.token = token
        // Ideally we would validate token here but for mock we just check existence
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<any>) => {
        state.isLoading = false
        state.token = action.payload.accessToken
        state.user = action.payload.user
      })
      .addCase(loginUser.rejected, (state, action: PayloadAction<any>) => {
        state.isLoading = false
        state.error = action.payload
      })
  },
})

export const { logout, checkAuth } = authSlice.actions
export default authSlice.reducer
