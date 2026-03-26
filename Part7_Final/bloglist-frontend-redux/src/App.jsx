import { useState, useEffect, useRef } from 'react'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'
import BlogForm from './components/BlogForm'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import blogService from './services/blogs'

import { useSelector, useDispatch } from 'react-redux'
import { showNotification } from './reducers/notificationReducer'
import { initialiseBlogs, addBlogAsync, likeBlogAsync, removeBlogAsync } from './reducers/blogReducer'
import { loadUserFromStorage, loginUser, logoutUser } from './reducers/userReducer'

const App = () => {
  const dispatch = useDispatch()
  const blogs = useSelector(state => state.blogs)
  const user = useSelector(state => state.user)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    dispatch(initialiseBlogs())
  }, [dispatch])

  useEffect(() => {
    dispatch(loadUserFromStorage())
  }, [dispatch])

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      await dispatch(loginUser({ username, password }))
      setUsername('')
      setPassword('')
      dispatch(showNotification('successfully logged in', 'success'))
    } catch {
      dispatch(showNotification('invalid credentials', 'error'))
    }
  }

  const likeBlog = (blog) => {
    dispatch(likeBlogAsync(blog))
  }

  const createBlog = async (blogObject) => {
    blogFormRef.current.toggleVisibility()

    try {
      dispatch(addBlogAsync(blogObject))
      const message = `a new blog ${blogObject.title} by ${blogObject.author} added`
      dispatch(showNotification(message, 'success'))
    } catch {
      dispatch(showNotification('Failed to create a blog', 'error'))
    }
  }

  const deleteBlog = (blog) => {
    const ok = window.confirm(`Remove blog ${blog.title} by ${blog.author}`)
    if (!ok) { return }

    try {
      dispatch(removeBlogAsync(blog.id))
      dispatch(showNotification('blog removed', 'success'))
    } catch (res) {
      console.log(res)
      dispatch(showNotification('Unauthorised', 'error'))
    }
  }

  const blogFormRef = useRef()

  const blogForm = () => (
    <Togglable buttonLabel={'create new blog'} ref={blogFormRef}>
      <BlogForm createBlog={createBlog} userId={user.id} />
    </Togglable>
  )

  const showBlogs = () => (
    <div>
      <h2>blogs</h2>
      {blogs.map(blog =>
        <Blog key={blog.id} blog={blog} handleLike={likeBlog} handleDelete={deleteBlog} currentUser={user} />
      )}

    </div>
  )
  if (user === null) {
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
      <h2>blogs</h2>
      <Notification />
      {user.name} is logged in <button onClick={() => dispatch(logoutUser())}>Logout</button>
      {blogForm()}
      {showBlogs()}
    </div>
  )

}

export default App