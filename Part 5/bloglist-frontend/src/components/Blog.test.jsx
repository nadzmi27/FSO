import { render, screen } from '@testing-library/react'
import Blog from './Blog'
import userEvent from '@testing-library/user-event'

describe('<Blog />', () => {
    let handleLike
    let handleDelete
    let blog

    beforeEach(() => {
        handleLike = vi.fn()
        handleDelete = vi.fn()
        blog = {
            title: 'testing-title',
            author: 'testing-author',
            url: 'url.com',
            likes: 10,
            user: {
                username: 'tester-username',
                name: 'tester-name',
                id: 'tester-id'
            },
            id: 'testing-blog-id'
        }
        render(
            <Blog blog={blog} handleLike={handleLike} handleDelete={handleDelete} />
        )
    })

    test('on default shows only title and author', () => {
        // Title and author are visible
        expect(screen.getByText(new RegExp(blog.title))).toBeVisible()
        expect(screen.getByText(new RegExp(blog.author))).toBeVisible()

        // Details section is hidden
        const details = document.querySelector('.blog-details')
        expect(details).not.toBeVisible()
    })

    test('after clicking view button, details are showed', async () => {
        const user = userEvent.setup()
        const button = screen.getByText('view')
        await user.click(button)

        // Details section is visible
        const details = document.querySelector('.blog-details')
        expect(details).toBeVisible()

        // URL and likes should now be visible
        expect(screen.getByText(new RegExp(blog.url))).toBeVisible()
        expect(screen.getByText(new RegExp(`${blog.likes}`))).toBeVisible()
    })

    test('clicking like twice will calls event handler twice', async () => {
        const user = userEvent.setup()
        const viewButton = screen.getByText('view')
        await user.click(viewButton)

        const likeButton = screen.getByText('like')
        await user.click(likeButton)
        await user.click(likeButton)

        expect(handleLike).toHaveBeenCalledTimes(2)
    })
})