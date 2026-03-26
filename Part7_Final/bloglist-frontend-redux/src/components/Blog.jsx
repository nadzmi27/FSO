import { useState } from 'react'

const Blog = ({ blog, handleLike, handleDelete, currentUser }) => {
  const [visible, setVisible] = useState(false)

  const showWhenVisible = { display: visible ? '' : 'none' }
  // only show remove button if logged-in user is the creator
  const showRemove = currentUser && blog.user.username === currentUser.username

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div style={blogStyle} className='blog'>
      <div className='blog-summary'>
        {blog.title} {blog.author}
        <button onClick={toggleVisibility}>{visible ? 'hide' : 'view'}</button>
      </div>
      <div className='blog-details' style={showWhenVisible}>
        <a className="blog-url" href={blog.url}>{blog.url}</a>
        <br />
        <span className="blog-likes">{blog.likes}</span>
        <button onClick={() => handleLike(blog)}>like</button>
        <br />
        <br />
        <span className="blog-user">{blog.user.name}</span>
        <br />
        {showRemove && <button onClick={() => handleDelete(blog)}>remove</button>}
      </div>
    </div>
  )
}

export default Blog