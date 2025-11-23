import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import api from '../../api/axios'
import { TasksState, Task } from '../../types'

const initialState: TasksState = {
  items: [],
  isLoading: false,
  error: null,
  filter: 'all',
  search: '',
}

export const fetchTasks = createAsyncThunk('tasks/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/tasks')
    return response.data
  } catch (err: any) {
    return rejectWithValue(err.message)
  }
})

export const createTask = createAsyncThunk('tasks/create', async (data: Omit<Task, 'id' | 'createdAt'>, { rejectWithValue }) => {
  try {
    const newTask = {
      ...data,
      createdAt: new Date().toISOString()
    }
    const response = await api.post('/tasks', newTask)
    return response.data
  } catch (err: any) {
    return rejectWithValue(err.message)
  }
})

export const updateTask = createAsyncThunk('tasks/update', async ({ id, data }: { id: number | string, data: Partial<Task> }, { rejectWithValue }) => {
  try {
    const response = await api.patch(`/tasks/${id}`, data)
    return response.data
  } catch (err: any) {
    return rejectWithValue(err.message)
  }
})

export const deleteTask = createAsyncThunk('tasks/delete', async (id: number | string, { rejectWithValue }) => {
  try {
    await api.delete(`/tasks/${id}`)
    return id
  } catch (err: any) {
    return rejectWithValue(err.message)
  }
})

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<TasksState['filter']>) => {
      state.filter = action.payload
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchTasks.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
        state.isLoading = false
        state.items = action.payload
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      // Create
      .addCase(createTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.items.push(action.payload)
      })
      // Update
      .addCase(updateTask.fulfilled, (state, action: PayloadAction<Task>) => {
        const index = state.items.findIndex(t => t.id === action.payload.id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      // Delete
      .addCase(deleteTask.fulfilled, (state, action: PayloadAction<number | string>) => {
        state.items = state.items.filter(t => t.id !== action.payload)
      })
  },
})

export const { setFilter, setSearch } = tasksSlice.actions
export default tasksSlice.reducer
