const mongoose = require('mongoose')
const assert = require('node:assert')
const supertest = require('supertest')
const app = require('../app')
const User = require('../models/user')
const helper = require('./test_helper')

const api = supertest(app)

describe('Testing Users with two initial users', () => {
    beforeEach(async () => {
        await User.deleteMany({})
        const usersBefore = await User.find({})
        const promiseArray = helper.initialUsers.map(user => {
            return api.post('/api/users').send(user).expect(201)
        })
        await Promise.all(promiseArray)
        const usersAfter = await User.find({})
    })

    test('Adding user', async () => {
        const user = {
            username: 'NewUser123',
            name: 'A new user',
            password: 'newuser123'
        }

        await api.post('/api/users').send(user)
        const usersAtEnd = await helper.usersInDb()
        assert.strictEqual(usersAtEnd.length, helper.initialUsers.length + 1)
    })

    test('Adding user with existing username should be invalid', async () => {
        const newUser = {
            username: helper.initialUsers[0].username,
            name: 'Duplicate Username',
            password: 'somepassword123'
        }
        const response = await api.post('/api/users').send(newUser)
        expect(response.body.error).toContain('username')
        expect(response.body.error).toContain('unique')
    })

    test('Adding user with username length below minimum (3) should be invalid', async () => {
        const newUser = {
            username: 'nu',
            name: 'New User',
            password: 'somepassword123'
        }
        const response = await api.post('/api/users').send(newUser)
        expect(response.body.error).toContain('username')
        expect(response.body.error).toContain('shorter than the minimum allowed length')
    })

    test('Adding user with password length below minimum should be invalid', async () => {
        const newUser = {
            username: 'newuser123',
            name: 'New User',
            password: 'pw'
        }
        const response = await api.post('/api/users').send(newUser)
        expect(response.body.error).toContain('password')
        expect(response.body.error).toContain('longer than')
    })
})

afterAll(async () => {
    await mongoose.connection.close()
})