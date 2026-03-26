import { useRef } from 'react'
import { useBlogs } from '../hooks/useBlogs'
import { useAuthState } from '../contexts/AuthContext'

import Blog from './Blog'
import BlogForm from './BlogForm'
import Togglable from './Togglable'

const Blogs = () => {
    const user = useAuthState()
    const { blogsQuery, createBlogMutation } = useBlogs()

    const blogFormRef = useRef()

    if (blogsQuery.isPending) return <div>loading data...</div>
    if (blogsQuery.isError) return <div>server error</div>

    const blogs = blogsQuery.data

    const createBlog = (blogObject) => {
        blogFormRef.current.toggleVisibility()
        createBlogMutation.mutate(blogObject)
    }

    return (
        <div>
            <h2>blogs</h2>

            <Togglable buttonLabel="create new blog" ref={blogFormRef}>
                <BlogForm createBlog={createBlog} userId={user.id} />
            </Togglable>

            {blogs
                .slice()
                .sort((a, b) => b.likes - a.likes)
                .map(blog => (
                    <Blog
                        key={blog.id}
                        blog={blog}
                    />
                ))}
        </div>
    )
}

export default Blogs