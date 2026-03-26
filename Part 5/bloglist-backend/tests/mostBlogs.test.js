const { test, describe } = require('node:test')
const assert = require('node:assert')
const helper = require('./test_helper')
const listHelper = require('../utils/list_helper')

describe('test for most blogs', () => {
    test('author with most blog posted should be returned', () => {
        console.log(helper.initialBlogs)
        const result = listHelper.mostBlogs(helper.initialBlogs)
        const expected = {
            author: "Robert C. Martin",
            blogs: 3
        }
        assert.deepStrictEqual(result, expected)
    })
})