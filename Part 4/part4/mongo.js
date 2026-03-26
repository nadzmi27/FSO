const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = encodeURIComponent(process.argv[2])
const test = process.argv[3]

const url = test
  ? `mongodb+srv://fullstack:${password}@cluster0.0vwyy3m.mongodb.net/testNoteApp?retryWrites=true&w=majority&appName=Cluster0`
  : `mongodb+srv://fullstack:${password}@cluster0.0vwyy3m.mongodb.net/noteApp?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery', false)

mongoose.connect(url, { family: 4 })

const noteSchema = new mongoose.Schema({
  content: {
    type: String,
    minLength: 5,
    required: true
  },
  important: Boolean,
  createdAt: { type: Date, default: Date.now }
})

const Note = mongoose.model('Note', noteSchema)

const note = new Note({
  content: 'I\'m an elephant',
  important: true,
})

// note.save().then(() => {
//   console.log('note saved!')
// }).catch(err => {
//   console.log('Error:', err)
// }).finally(() => {
//   console.log('connection closed')
//   mongoose.connection.close()
// })

// Fetch Notes
Note.find({})
  .then(result => {
    result.forEach(note => {
      console.log(note)
    })
  })
  .finally(() => {
    mongoose.connection.close()
  })