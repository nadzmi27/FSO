import { useParams, useNavigate } from 'react-router-dom'
import { useBlogs } from '../hooks/useBlogs'
import { useAuthState } from '../contexts/AuthContext'
import { useState } from 'react'

const BlogDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = useAuthState()
  const { blogsQuery, updateBlogMutation, deleteBlogMutation, addCommentMutation } = useBlogs()
  const [comment, setComment] = useState('')

  if (blogsQuery.isPending) return <div>loading...</div>
  if (blogsQuery.isError) return <div>error</div>

  const blog = blogsQuery.data.find(b => b.id === id)

  if (!blog) return <div>blog not found</div>

  const likeBlog = () => updateBlogMutation.mutate({ ...blog, likes: blog.likes + 1 })
  const deleteBlog = () => {
    if (!window.confirm(`Remove blog ${blog.title}?`)) return
    deleteBlogMutation.mutate(blog.id, {
      onSuccess: () => {
        navigate('/')
      }
    })
  }

  const handleAddComment = (e) => {
    e.preventDefault()
    if (!comment) return
    addCommentMutation.mutate({ blogId: blog.id, comment })
    setComment('')
  }

  const canDelete = blog.user && user && blog.user.id === user.userId

  return (
    <div>
      <h2>{blog.title}</h2>
      <a href={blog.url}>{blog.url}</a>
      <div>
        likes {blog.likes} <button onClick={likeBlog}>like</button>
      </div>
      <div>added by {blog.user?.name}</div>
      {canDelete && <button onClick={deleteBlog}>remove</button>}

      <div>
        <h3>comments</h3>
        <form onSubmit={handleAddComment}>
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
          />
          <button type="submit">add comment</button>
        </form>

        {blog.comments.length === 0
          ? <div>No comments yet</div>
          : <ul>
            {blog.comments.map((c, index) => <li key={index}>{c}</li>)}
          </ul>
        }
      </div>
    </div>
  )
}

export default BlogDetail
