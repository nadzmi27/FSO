import { Link } from 'react-router-dom'

const Blog = ({ blog }) => {
  if (!blog) return null

  return (
    <div>
      <Link to={`/blogs/${blog.id}`}>
        {blog.title} {blog.author}
      </Link>
    </div>
  )
}

export default Blog
