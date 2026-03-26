const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

describe('favourite blog', () => {
    const blogs = [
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

    test('favorite blog from multiple blogs', () => {
        const result = listHelper.favoriteBlog(blogs)
        const expected = {
            "title": "testing 3",
            "author": "Jane Doe",
            "url": "example3.com",
            "likes": 20,
            "id": "695b911bcbc22382f347128e"
        }
        assert.deepStrictEqual(result, expected)
    })

    test('favourite of empty list of blogs is null', )
})