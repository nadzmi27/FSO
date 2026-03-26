require("dotenv").config()
const Phonebook = require("./models/phonebook")
const morgan = require("morgan")
const express = require("express")
const app = express()

morgan.token('dataSent', (req, res) => JSON.stringify(req.body))
app.use(morgan(":method :url :status :res[content-length] - :response-time ms :dataSent"))
app.use(express.json())
app.use(express.static('dist'))

// const requestLogger = (request, response, next) => {
//     console.log('Method:', request.methtod)
//     console.log('Path:', request.path)
//     console.log('Body:', request.body)
//     console.log('---')
//     next()
// }
// app.use(requestLogger)

// let persons = [
//     {
//         "id": "1",
//         "name": "Arto Hellas",
//         "number": "040-123456"
//     },
//     {
//         "id": "2",
//         "name": "Ada Lovelace",
//         "number": "39-44-5323523"
//     },
//     {
//         "id": "3",
//         "name": "Dan Abramov",
//         "number": "12-43-234345"
//     },
//     {
//         "id": "4",
//         "name": "Mary Poppendieck",
//         "number": "39-23-6423122"
//     }
// ]

app.get('/', (request, response) => {
    response.send('<h1> Phonebook app </h1>')
})

app.get('/api/persons', (request, response) => {
    Phonebook.find({}).then(persons => {
        console.log("Running")
        response.json(persons)
    })
})

app.get('/api/persons/:id', (request, response, next) => {
    Phonebook.findById(request.params.id)
        .then(person => {
            if (person) {
                response.json(person)
            } else {
                response.statusMessage(404).end()
            }
        })
        .catch(error => next(error))
})

app.delete('/api/persons/:id', (request, response, next) => {
    Phonebook.findByIdAndDelete(request.params.id).
        then(result => {
            response.status(204).end()
        })
        .catch(error => next(error))
})

// const generateId = () => {
//     const maxId = persons.length > 0
//         ? Math.max(...persons.map(p => p.id))
//         : 0
//     return String(maxId + 1)
// }

app.post('/api/persons', (request, response, next) => {
    const { name, number } = request.body
    if (!(name && number)) {
        return response.status(400).json({
            error: "name or number is missing"
        })
    }

    if (request.header('Content-Type') !== 'application/json') {
        return response.status(400).json({ error: 'Content-Type Unsupported' })
    }

    const person = new Phonebook({
        name: name,
        number: number,
    })

    person.save()
        .then(person => {
            response.json(person)
        })
        .catch(error => {
            console.log("ERROR!!!")
            next(error)
        })
})

app.put('/api/persons/:id', (request, response, next) => {
    const { name, number } = request.body
    console.log(request.body)
    Phonebook.findById(request.params.id)
        .then(person => {
            if (!person) {
                return response.status(404).end()
            }

            person.number = number

            return person.save()
                .then(updatedPerson => {
                    response.json(updatedPerson)
                })
                .catch(error => next(error))
        })
})

app.get('/info', (request, response) => {
    const currentTime = new Date()
    Phonebook.find({}).then(persons => {
        const msg = `<div><p>Phonebook has info for ${persons.length} people</p><p>${currentTime.toString()}</p></div>`
        response.send(msg)
    })
})


const unknownEndpoint = (request, response) => {
    response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

//
const errorHandler = (error, request, response, next) => {
    console.log("Name:", error.name)
    console.log("Message:", error.message)

    if (error.name === 'CastError') {
        return response.status(400).send({ error: 'malformatted id' })
    } else if (error.name === 'ValidationError') {
        return response.status(400).send({ error: error.message })
    }

    next(error)
}

app.use(errorHandler)

//
const PORT = 3001
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT} \ngo to http://localhost:3001`)
})


