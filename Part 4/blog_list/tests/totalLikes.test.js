const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

describe('total likes', () => {
    // One Blog
    const listWithOneBlog = [
        {
            "title": "testing",
            "author": "John Doe",
            "url": "example.com",
            "likes": 5,
            "id": "695a87a8b1bbe5721d591567"
        }
    ]

    test('when list has only one blog, equals to the likes of that', () => {
        const result = listHelper.totalLikes(listWithOneBlog)
        assert.strictEqual(result, 5)
    })

    // Many Blogs
    const listWithManyBlogs = [
    {
        "title": "testing",
        "author": "John Doe",
        "url": "example.com",
        "likes": 5,
        "id": "695a87a8b1bbe5721d591567"
    },
    {
        "title": "testing 2",
        "author": "John Does",
        "url": "example2.com",
        "likes": 12,
        "id": "695b90ff7e6297c8854ab837"
    },
    {
        "title": "testing 3",
        "author": "Jane Doe",
        "url": "example3.com",
        "likes": 20,
        "id": "695b911bcbc22382f347128e"
    }
]

    test('when list has many blogs, likes equal total', () => {
        const result = listHelper.totalLikes(listWithManyBlogs)
        assert.strictEqual(result, 37)
    })

    // No blog
    const listWithZeroBlog = []

    test('when list has zero blog, likes equal 0', () => {
        const result = listHelper.totalLikes(listWithZeroBlog)
        assert.strictEqual(result, 0)
    })
})

