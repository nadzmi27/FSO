const { test, describe } = require('node:test')
const assert = require('node:assert')
const blogs = require('./test_helper').initialBlogs
const listHelper = require('../utils/list_helper')

describe('test for most likes', () => {
    test('author with most likes should be returned', () => {
        const result = listHelper.mostLikes(blogs)
        const expected = {
            author: "Edsger W. Dijkstra",
            likes: 17
        }
        assert.deepStrictEqual(result, expected)
    })
})