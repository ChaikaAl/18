import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { checkAuth } from './features/auth/authSlice'
import { AppDispatch, RootState } from './store'

// Pages
import LoginPage from './pages/LoginPage'
import TasksPage from './pages/TasksPage'
import TaskDetailPage from './pages/TaskDetailPage'
import TaskNewPage from './pages/TaskNewPage'
import AboutPage from './pages/AboutPage'

// Components
import Layout from './components/Layout'

const PrivateRoute = () => {
  const { token } = useSelector((state: RootState) => state.auth)
  return token ? <Outlet /> : <Navigate to="/login" />
}

const PublicRoute = () => {
  const { token } = useSelector((state: RootState) => state.auth)
  return token ? <Navigate to="/tasks" /> : <Outlet />
}

function App() {
  const dispatch = useDispatch<AppDispatch>()
  
  useEffect(() => {
    dispatch(checkAuth())
  }, [dispatch])

  return (
    <Router>
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>
        
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/tasks" replace />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="tasks/new" element={<TaskNewPage />} />
            <Route path="tasks/:id" element={<TaskDetailPage />} />
            <Route path="about" element={<AboutPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  )
}

export default App
