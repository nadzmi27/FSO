const assert = require('node:assert')
const { describe, test, after, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const helper = require('./test_helper')

const api = supertest(app)

beforeEach(async () => {
    await Blog.deleteMany({})
    await Blog.insertMany(helper.initialBlogs)
})

test('blogs are returned as json', async () => {
    await api
        .get('/api/blogs')
        .expect(200)
        .expect('Content-Type', /application\/json/)
})

test('unique identifier is id not _id', async () => {
    const blogs = await api.get('/api/blogs')
})

test('creating new post', async () => {
    const newBlog = {
        title: "How to create test in Node",
        author: "John Doe",
        url: "http://www.exampletest.com",
        likes: 67,
    }

    response = await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)
})

test('if likes property is missing, the default is 0', async () => {
    const newBlog = {
        title: "How to create test in Node",
        author: "John Doe",
        url: "http://www.exampletest.com",
    }

    const response = await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.likes, 0)
})

test('if title properties are missing, return 400', async () => {
    const newBlog = {
        author: "John Doe",
        url: "http://www.exampletest.com",
        likes: 5
    }

    await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(400)
})

test('if url properties are missing, return 400', async () => {
    const newBlog = {
        title: "Some Title",
        author: "John Doe",
        likes: 5
    }

    await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(400)
})

after(async () => {
    mongoose.connection.close()
})