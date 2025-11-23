export interface User {
  id: number
  email: string
  name: string
}

export interface Task {
  id: number | string
  title: string
  description: string
  completed: boolean
  createdAt: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  error: string | null
}

export interface TasksState {
  items: Task[]
  isLoading: boolean
  error: string | null
  filter: 'all' | 'completed' | 'active'
  search: string
}
