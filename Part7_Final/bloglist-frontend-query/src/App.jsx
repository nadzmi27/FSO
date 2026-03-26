import { useState } from 'react'
import { useAuthState, useAuthDispatch } from './contexts/AuthContext'
import { Routes, Route } from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import Navigation from './components/Navigation'
import Blogs from './components/Blogs'
import BlogDetail from './components/BlogDetail'
import Users from './components/Users'
import User from './components/User'

const App = () => {
  const user = useAuthState()
  const { login, logout } = useAuthDispatch()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (event) => {
    event.preventDefault()
    login({ username, password })
    setUsername('')
    setPassword('')
  }

  if (!user) {
    return (
      <div>
        <h2>log in  to application</h2>
        <Notification />
        <LoginForm
          handleLogin={handleLogin}
          username={username}
          password={password}
          setUsername={setUsername}
          setPassword={setPassword}
        />
      </div>
    )
  }

  return (
    <div>
      <Navigation />
      <Notification />
      <Routes>
        <Route path="/" element={<Blogs />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<User />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
      </Routes>
    </div>
  )

}

export default App