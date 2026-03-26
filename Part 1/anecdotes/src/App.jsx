import './App.css'
import { useState } from 'react'

const randomInt = (k) => Math.floor(Math.random() * k)

const PickAnecdote = ({ onClick }) => <button onClick={onClick} >next anecdote</button>

const VoteAnecdote = ({ onClick }) => <button onClick={onClick}>vote</button>

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0))
  const [highestVote, setHighest] = useState(0)

  const setHighestVote = () => {
    const highestVote = votes.indexOf(Math.max(...votes))
    setHighest(highestVote)
  }
  const pickRandom = () => {
    const randomIndex = randomInt(anecdotes.length)
    setSelected(randomIndex)
  }

  const voteAnecdote = () => {
    const copy = [...votes]
    copy[selected] += 1
    setVotes(copy)
    setHighestVote()
  }

  return (
    <>
      <div>
        <h2>Anecdote of the day</h2>
        {anecdotes[selected]}
        <p>has {votes[selected]} votes</p>
      </div>
      <div>
        <VoteAnecdote onClick={() => voteAnecdote()} />
        <PickAnecdote onClick={() => pickRandom()} />
      </div>
      <div>
        <h2>Anecdote with the most votes</h2>
        {anecdotes[highestVote]}
        <p>has {votes[highestVote]} votes</p>
      </div>
    </>
  )
}

export default App
