import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

const blogSlice = createSlice({
    name: 'blog',
    initialState: [],
    reducers: {
        setBlogs(state, action) {
            return action.payload.
                sort((a, b) => b.likes - a.likes)
        },
        addBlog(state, action) {
            state.push(action.payload)
        },
        likeBlog(state, action) {
            const likedBlog = action.payload
            const index = state.findIndex(b => b.id === likedBlog.id)
            if (index !== -1) state[index] = likedBlog
            state.sort((a, b) => b.likes - a.likes)
        },
        removeBlog(state, action) {
            const id = action.payload
            return state.filter(blog => blog.id !== id)
                .sort((a, b) => b.likes - a.likes)
        }
    }
})

export const { setBlogs, addBlog, likeBlog, removeBlog } = blogSlice.actions

export const initialiseBlogs = () => {
    return async (dispatch) => {
        const blogs = await blogService.getAll()
        dispatch(setBlogs(blogs))
    }
}

export const addBlogAsync = (content) => {
    return async (dispatch) => {
        const newBlog = await blogService.createBlog(content)
        dispatch(addBlog(newBlog))
    }
}

export const likeBlogAsync = (blog) => {
    return async (dispatch) => {
        const updatedBlog = {
            ...blog,
            likes: blog.likes + 1
        }

        const saved = await blogService.update(blog.id, updatedBlog)
        dispatch(likeBlog({ ...saved, user: blog.user }))
    }
}

export const removeBlogAsync = (id) => {
    return async (dispatch) => {
        await blogService.remove(id)
        dispatch(removeBlog(id))
    }
}

export default blogSlice.reducer