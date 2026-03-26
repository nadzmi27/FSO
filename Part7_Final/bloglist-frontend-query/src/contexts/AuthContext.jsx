import { createContext, useReducer, useContext, useEffect } from 'react'
import loginService from '../services/login'
import { setToken } from '../services/authToken'
import { useNotification } from '../hooks/useNotification'

const AuthStateContext = createContext()
const AuthDispatchContext = createContext()

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return action.payload
    case 'LOGOUT':
      return null
    default:
      return state
  }
}

export const AuthProvider = ({ children }) => {
  const { showNotification } = useNotification()
  const [state, dispatch] = useReducer(authReducer, null)

  // load user from localStorage on mount
  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      dispatch({ type: 'LOGIN', payload: user })
      setToken(user.token)
    }
  }, [])

  // login function
  const login = async ({ username, password }) => {
    try {
      const user = await loginService({ username, password })
      window.localStorage.setItem('loggedBlogUser', JSON.stringify(user))
      setToken(user.token)
      dispatch({ type: 'LOGIN', payload: user })
    } catch {
      showNotification('invalid credentials', 'error')
    }
  }

  // logout function
  const logout = () => {
    window.localStorage.removeItem('loggedBlogUser')
    setToken(null)
    dispatch({ type: 'LOGOUT' })
  }

  return (
    <AuthStateContext.Provider value={state}>
      <AuthDispatchContext.Provider value={{ login, logout }}>
        {children}
      </AuthDispatchContext.Provider>
    </AuthStateContext.Provider>
  )
}

// custom hooks to consume context
export const useAuthState = () => useContext(AuthStateContext)
export const useAuthDispatch = () => useContext(AuthDispatchContext)
