const _ = require('lodash')
const blog = require('../models/blog')

const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => {
    return blogs ? blogs.reduce((acc, cur) => cur.likes + acc, 0) : 0
}

const favoriteBlog = (blogs) => {
    if (blogs.length === 0) {
        return null
    }

    return blogs.reduce((fave, current) => {
        return current.likes > fave.likes ? current : fave
    })
}

const mostBlogs = (blogs) => {
    if (blogs.length === 0) return null

    const grouped = _.groupBy(blogs, 'author')

    const topAuthor = _.maxBy(
        Object.keys(grouped),
        (author) => grouped[author].length
    )

    return {
        author: topAuthor,
        blogs: grouped[topAuthor].length
    }
}

const mostLikes = (blogs) => {
    if (blogs.length === 0) return null

    const grouped = _.groupBy(blogs, 'author')

    const topAuthor = _.maxBy(
        Object.keys(grouped),
        (author) => _.sumBy(grouped[author], 'likes')
    )

    return {
        author: topAuthor,
        likes: _.sumBy(grouped[topAuthor], 'likes')
    }
}

module.exports = {
    dummy,
    totalLikes,
    favoriteBlog, 
    mostBlogs,
    mostLikes
}