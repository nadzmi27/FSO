import { Link } from 'react-router-dom'
import { useAuthState, useAuthDispatch } from '../contexts/AuthContext'

const Navigation = () => {
  const user = useAuthState()
  const { logout } = useAuthDispatch()

  const padding = { paddingRight: 10 }

  return (
    <div>
      <Link style={padding} to="/">blogs</Link>
      <Link style={padding} to="/users">users</Link>

      {user && (
        <span>
          {user.name} logged in{' '}
          <button onClick={logout}>logout</button>
        </span>
      )}
    </div>
  )
}

export default Navigation
