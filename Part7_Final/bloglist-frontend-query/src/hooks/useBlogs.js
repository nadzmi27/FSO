import { useQueryClient, useQuery, useMutation } from '@tanstack/react-query'
import blogService from '../services/blogs'
import { useNotification } from './useNotification'

export const useBlogs = () => {
    const queryClient = useQueryClient()
    const { showNotification } = useNotification()

    const blogsQuery = useQuery({
        queryKey: ['blogs'],
        queryFn: blogService.getAll,
        retry: false,
        refetchOnWindowFocus: false
    })

    const updateBlogMutation = useMutation({
        mutationFn: async (blogToUpdate) => {
            const updatedBlog = await blogService.update(blogToUpdate.id, blogToUpdate)
            return { blogToUpdate, updatedBlog }
        },
        onSuccess: ({ blogToUpdate, updatedBlog }) => {
            const blogs = queryClient.getQueryData(['blogs'])
            queryClient.setQueryData(['blogs'],
                blogs.map(blog =>
                    blog.id === updatedBlog.id
                        ? { ...updatedBlog, user: blogToUpdate.user }
                        : blog
                )
            )
            showNotification(`you liked '${updatedBlog.title}'`, 'success')
        },
        onError: () => {
            showNotification('Failed to like blog', 'error')
        }
    })

    const createBlogMutation = useMutation({
        mutationFn: blogService.createBlog,
        onSuccess: (newBlog) => {
            const blogs = queryClient.getQueryData(['blogs'])
            queryClient.setQueryData(['blogs'], blogs.concat(newBlog))
            showNotification(
                `a new blog ${newBlog.title} by ${newBlog.author} added`,
                'success'
            )
        },
        onError: () => {
            showNotification('Failed to create blog', 'error')
        }
    })

    const deleteBlogMutation = useMutation({
        mutationFn: async (id) => {
            await blogService.remove(id)
            return id
        },
        onSuccess: (id) => {
            queryClient.invalidateQueries(['blogs'])
            const blogs = queryClient.getQueryData(['blogs'])
            queryClient.setQueryData(['blogs'], blogs.filter(
                blog => blog.id !== id
            ))
            showNotification('Blog removed', 'success')
        },
        onError: () => {
            showNotification('Unauthorised', 'error')
        }
    })

    const addCommentMutation = useMutation({
        mutationFn: ({ blogId, comment }) => {
           return blogService.addComment(blogId, comment)
        },
        onSuccess: (updatedBlog) => {
            const blogs = queryClient.getQueryData(['blogs'])
            queryClient.setQueryData(['blogs'], blogs.map(blog =>
                blog.id === updatedBlog.id ? updatedBlog : blog
            ))
            showNotification('comment added', 'success')
        },
        onError: () => {
            showNotification('failed to add comment', 'error')
        }

    })

    return {
        blogsQuery,
        updateBlogMutation,
        createBlogMutation,
        deleteBlogMutation,
        addCommentMutation
    }
}