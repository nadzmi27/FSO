const mongoose = require("mongoose")

mongoose.set("strictQuery", false)

const url = process.env.MONGODB_URI

console.log("Connecting to:", url)
mongoose.connect(url, { family: 4 })
    .then(result => {
        console.log("Connected to the database")
    })
    .catch(error => {
        console.log("Error encountered: ", error)
    })

const phonebookSchema = new mongoose.Schema({
    name: {
        type: String,
        minLength: 3,
        required: true,
        unique: [true, 'Name is required'],
    },
    number: {
        type: String,
        minLength: [8, 'Phone number must be at least 8 digits long'],
        validate: {
            validator: (v) => /(^\d{2}-\d{6,}$)|(^\d{3}-\d{5,}$)/.test(v),
            message: (props) => `${props.value} not a valid phone number. Use one of following formats: xx-xxxxxx or xxx-xxxxx`
        },
        required: true
    }
})

phonebookSchema.set('toJSON', {
    transform: (document, returnedObject) => {
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
})

module.exports = mongoose.model('Phonebook', phonebookSchema)