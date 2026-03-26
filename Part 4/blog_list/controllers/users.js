const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')

// Get users details
usersRouter.get('/', async (request, response) => {
    const users = await User.find({})
    .populate('blogs', { title: 1, author: 1, url: 1 })
    response.json(users)
})

// Create new users
usersRouter.post('/', async (request, response, next) => {
    const {username, name, password} = request.body
    if(password.length < 3){
        const err = new Error("password must be longer than 3 or more characters")
        err.name = "InvalidPassword"
        err.status = 400
        return next(err)
    }
    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    const user = new User({
        username,
        name,
        passwordHash
    })

    const savedUser = await user.save()
    response.status(201).json(savedUser)
})

module.exports = usersRouter