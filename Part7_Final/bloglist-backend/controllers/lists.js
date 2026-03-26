const jwt = require('jsonwebtoken')
const listRouter = require('express').Router()
const { userExtractor } = require('../utils/middleware')
const Blog = require('../models/blog')
const User = require('../models/user')

listRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1, id: 1 })
  response.json(blogs)
})

listRouter.post('/', userExtractor, async (request, response) => {
  const body = request.body
  const user = request.user

  const blog = new Blog({
    title: body.title,
    author: body.author,
    url: body.url,
    user: user._id,
    likes: body.likes,
  })

  const savedBlog = await blog.save()
  user.blogs = user.blogs.concat(savedBlog._id)
  await user.save()
  
  // populate user before sending
  const populatedBlog = await savedBlog.populate('user', { username: 1, name: 1, id: 1 })
  response.status(201).json(savedBlog)
})

listRouter.post('/:id/comments', async (request, response) => {
  const { comment } = request.body
  const blog = await Blog.findById(request.params.id)

  if (!blog) {
    return response.status(404).json({ error: 'blog not found' })
  }

  blog.comments = blog.comments.concat(comment)
  const updatedBlog = await blog.save()

  response.status(201).json(updatedBlog)
})


listRouter.get('/:id', async (request, response) => {
  const blog = await Blog.findById(request.params.id)
  if (blog) {
    response.json(blog)
  } else {
    response.status(404).end()
  }
})

listRouter.delete('/:id', userExtractor, async (request, response) => {
  const user = request.user
  const blog = await Blog.findById(request.params.id)

  if (!blog) {
    return response.status(404).end()
  }

  if (blog.user.toString() !== user._id.toString()) {
    return response.status(401).json({ error: 'invalid user' })
  }

  await Blog.findByIdAndDelete(request.params.id)
  response.status(204).end()
})

listRouter.put('/:id', userExtractor, async (request, response) => {
  const { title, url, author, likes } = request.body
  const user = request.user
  const blog = await Blog.findById(request.params.id)

  if (!blog) {
    return response.status(404).end()
  }

  blog.title = title
  blog.url = url
  blog.author = author
  blog.likes = likes
  blog.user = user._id

  const updatedNote = await blog.save()
  return response.json(updatedNote)
})

listRouter.get('/title/:title', async (request, response) => {
  const blogs = await Blog.find({ title: { $regex: request.params.title, $options: 'i' } })
  if (blogs) {
    response.json(blogs)
  } else {
    response.status(404).end()
  }
})

module.exports = listRouter