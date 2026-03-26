import { useState } from 'react'
import { useEffect } from 'react'
import personsScript from './services/persons'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import SuccessNotification from './components/SuccessNotification'
import ErrorNotification from './components/ErrorNotification'

const App = () => {
  // const [persons, setPersons] = useState([
  //   { name: 'Arto Hellas', number: '040-123456', id: 1 },
  //   { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
  //   { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
  //   { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  // ])

  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filterName, setFilterName] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(
    () => {
      console.log("effect")
      personsScript.getAll()
        .then(personsData => {
          console.log("success")
          setPersons(personsData)
        })
    },
    []
  )

  const addPerson = (event) => {
    event.preventDefault()

    const personExist = persons.find(person => person.name === newName)
    if (personExist) {
      // alert(`${newName} is already added to the phonebook`)
      const ok = window.confirm(`${personExist.name} is already added to phonebook, replace the old number with a new one?`)
      if (ok) {
        const updatedPerson = {
          ...personExist, number: newNumber
        }
        personsScript.update(personExist.id, updatedPerson)
          .then(returnedPerson => {
            setPersons(persons.map(person => person.id === personExist.id ? returnedPerson : person))
            setSuccessMessage(`Updated ${returnedPerson.name}`)
            setNewName("")
            setNewNumber("")
            setTimeout(() => {
              setSuccessMessage(null)
            }, 3000)
          })
          .catch(err => {
            setErrorMessage(
              console.log(err)
              `Information of ${newName} has already been removed from server`
            )
            setTimeout(() => setErrorMessage(null), 3000)
          })
      }
    } else {
      const newPersonObject = {
        name: newName,
        number: newNumber,
      }

      // setPersons(persons.concat(newPersonObject))
      personsScript.create(newPersonObject)
        .then(returnedPerson => {
          console.log("added new contact")
          setPersons(persons.concat(returnedPerson))
          setNewName("")
          setNewNumber("")
          setSuccessMessage(`Added ${returnedPerson.name}`)
          setTimeout(() => {
            setSuccessMessage(null)
          }, 3000)
        })
        .catch(err => {
          setErrorMessage(`Error: ${err.response.data.error}`)
          setTimeout(() => setErrorMessage(null), 3000)
        })
    }
  }

  const deletePerson = (id) => {
    const person = persons.find(person => person.id === id)
    const ok = window.confirm(`Delete ${person.name}`)

    if (!ok) {
      return
    }

    personsScript.remove(id)
      .then(() => {
        setPersons(persons.filter(person => person.id !== id))
      })
  }

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }
  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }
  const handleFilterChange = (event) => {
    setFilterName(event.target.value)
  }

  const personsToShow = persons.filter(person => person.name.toLowerCase().includes(filterName.toLocaleLowerCase()))

  return (
    <div>
      <h2>Phonebook</h2>
      <SuccessNotification message={successMessage} />
      <ErrorNotification message={errorMessage} />
      <Filter
        filterName={filterName}
        handleFilterChange={handleFilterChange}
      />

      <h2>add new</h2>

      <PersonForm
        addPerson={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />

      <h2>Numbers</h2>
      <Persons personsToShow={personsToShow} deletePerson={deletePerson} />
    </div>
  )
}

export default App