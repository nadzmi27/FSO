const Person = ({person, deletePerson}) => {
    return(
        <div>
            {person.name} {person.number} <button onClick={() => deletePerson(person.id)}>Delete</button>
        </div>
    )
}

const Persons = ({ personsToShow, deletePerson }) => {
    return (
        <div>
            {
                personsToShow.map(person => <Person key={person.id} person={person} deletePerson={deletePerson}/>)
            }
        </div>
    )
}

export default Persons