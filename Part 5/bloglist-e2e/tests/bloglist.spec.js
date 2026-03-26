const { test, expect, beforeEach, describe } = require('@playwright/test')
const { initialUser, secondUser, loginWith, createBlog } = require('./helper')

describe('Blog app', () => {
    beforeEach(async ({ page, request }) => {
        await page.goto('/')
        await request.post('/api/testing/reset')
        await request.post('http://localhost:3003/api/users ', { data: initialUser })
        await request.post('http://localhost:3003/api/users ', { data: secondUser })

    })

    test('Login form is shown', async ({ page }) => {
        await expect(page.getByText('log in to application')).toBeVisible()
        await expect(page.getByLabel('username')).toBeVisible()
        await expect(page.getByLabel('password')).toBeVisible()
        await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
    })

    describe('Login', () => {
        test('succeeds with correct credentials', async ({ page }) => {
            await loginWith(page, initialUser.username, initialUser.password)
            await expect(page.getByText(`${initialUser.name} is logged in`)).toBeVisible()
        })

        test('fails with wrong credentials', async ({ page }) => {
            const errorDiv = page.locator('.error')
            await loginWith(page, initialUser.username, 'wrongpassword')
            await expect(errorDiv).toContainText('invalid credentials')
            await expect(page.getByText(`${initialUser.name} is logged in`)).not.toBeVisible()
        })

        describe('When logged in', () => {
            beforeEach(async ({ page }) => {
                await loginWith(page, initialUser.username, initialUser.password)
            })

            test('a new blog can be created', async ({ page }) => {
                await createBlog(page, 'Blog Title', 'Blog Author', 'testurl.com')
                const blog = page.locator('.blog-summary')
                await expect(blog.getByText(/Blog Title.*Blog Author/)).toBeVisible()
            })

            test('a blog can be liked', async ({ page }) => {
                await createBlog(page, 'Blog2 Title', 'Blog Author', 'testurl.com')
                const blog = page.locator('.blog').filter({
                    hasText: /Blog2 Title.*Blog Author/
                })
                await blog.getByRole('button', { name: 'view' }).click()

                const likesElement = blog.locator('.blog-likes')
                const initialLikes = Number(await likesElement.textContent())
                await blog.getByRole('button', { name: 'like' }).click()
                await expect(likesElement).toHaveText(String(initialLikes + 1))

            })

            test('user who created the blog can delete the blog', async ({ page }) => {
                await createBlog(page, 'Blog3 Title', 'Blog Author', 'testurl.com')
                const blog = page.locator('.blog').filter({
                    hasText: /Blog3 Title.*Blog Author/
                })
                await blog.getByRole('button', { name: 'view' }).click()

                // handle confirm dialog
                page.on('dialog', async dialog => {
                    expect(dialog.type()).toBe('confirm')
                    await dialog.accept()
                })

                await blog.getByRole('button', { name: 'remove' }).click()

                await expect(blog).not.toBeVisible()
            })

            test('blogs are sorted by the number of likes', async ({ page }) => {
                const blogs = page.locator('.blog')  // all blog containers
                await createBlog(page, 'Blog Title', 'Blog Author', 'testurl.com')
                await createBlog(page, 'Blog2 Title', 'Blog Author', 'testurl.com')
                await createBlog(page, 'Blog3 Title', 'Blog Author', 'testurl.com')
                await createBlog(page, 'Blog4 Title', 'Blog Author', 'testurl.com')

                const likesText = await blogs.locator('.blog-likes').allTextContents()
                const likes = likesText.map(Number)

                for (let i = 0; i < likes.length - 1; i++) {
                    expect(likes[i]).toBeGreaterThanOrEqual(likes[i + 1])
                }
            })
        })

        test('only creator sees delete button', async ({ page, request }) => {
            await loginWith(page, secondUser.username, secondUser.password)
            await createBlog(page, 'Tester2 Blog', secondUser.name, 'testurl.com')

            // log out tester2
            await page.evaluate(() => localStorage.clear())
            await page.reload()

            // log in as original tester
            await loginWith(page, initialUser.username, initialUser.password)

            const blog = page.locator('.blog').filter({
                hasText: new RegExp(`Tester2 Blog.*${secondUser.name}`)
            })

            await blog.getByRole('button', { name: 'view' }).click()

            await expect(
                blog.getByRole('button', { name: 'remove' })
            ).not.toBeVisible()
        })

    })
})