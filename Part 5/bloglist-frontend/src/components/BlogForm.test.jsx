import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

describe('<BlogForm />', () => {
  test('calls createBlog with correct details when a new blog is created', async () => {
    const createBlog = vi.fn() // or jest.fn() if using Jest
    const userId = 'user-123'

    render(<BlogForm createBlog={createBlog} userId={userId} />)

    const user = userEvent.setup()

    // Find input fields by label text
    const titleInput = screen.getByLabelText('title:')
    const authorInput = screen.getByLabelText('author:')
    const urlInput = screen.getByLabelText('url:')

    // Type into inputs
    await user.type(titleInput, 'New Blog Title')
    await user.type(authorInput, 'New Blog Author')
    await user.type(urlInput, 'https://newblog.com')

    // Submit the form
    const createButton = screen.getByText('create')
    await user.click(createButton)

    // Check that createBlog was called once
    expect(createBlog).toHaveBeenCalledTimes(1)

    // Check the argument passed to createBlog
    const blogArg = createBlog.mock.calls[0][0]
    expect(blogArg.title).toBe('New Blog Title')
    expect(blogArg.author).toBe('New Blog Author')
    expect(blogArg.url).toBe('https://newblog.com')
    expect(blogArg.user).toBe(userId)

    // likes is random, so we just check it exists and is a number
    expect(typeof blogArg.likes).toBe('number')
  })
})
