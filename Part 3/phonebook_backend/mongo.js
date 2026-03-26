const mongoose = require('mongoose')

if (process.argv.length < 5) {
    console.log("give password name number as arguments")
    process.exit(1)
}

const password =  encodeURIComponent(process.argv[2])
const name = process.argv[3]
const number = process.argv[4]

const url = `mongodb+srv://fullstack:${password}@cluster0.0vwyy3m.mongodb.net/phonebookApp?
retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery', false)

mongoose.connect(url, { family: 4})

const phonebookSchema = new mongoose.Schema({
    id: {type: Number, default: 0},
    name: {type: String},
    number: {type: String}
})

const Phonebook = new mongoose.model('Phonebook', phonebookSchema)

const newPerson = new Phonebook({
    name: name,
    number: number,
})

newPerson.save().then(result => {
    console.log(`added ${name} number ${number} to phonebook`)
}).catch(err => {
    console.log("error encountered:", err)
}).finally(() => {
    console.log("finished")
})

Phonebook.find({}).then(result => {
    result.forEach(person => {
        console.log(person.name, person.number)
    });
}).finally(() => {
    mongoose.connection.close()
})