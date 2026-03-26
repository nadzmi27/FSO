import { useSelector, useDispatch } from 'react-redux'
import { addVoteAnecdote } from '../reducers/anecdoteReducer'
import { showNotification} from '../reducers/notificationReducer'

const AnecdoteList = () => {
    const anecdotes = useSelector(state => {
        const regex = new RegExp(state.filter, 'i')
        return state.anecdotes.filter(
            anecdote => {
                return typeof anecdote.content === 'string' && regex.test(anecdote.content)
            })
    })
    const dispatch = useDispatch()

    const handleVote = (anecdote) => {
        const notificationMessage = `You voted '${anecdote.content}'`
        dispatch(showNotification(notificationMessage, 5))
        dispatch(addVoteAnecdote(anecdote.id))
    }
    return (
        anecdotes.map(anecdote => (
            <div key={anecdote.id}>
                <div>{anecdote.content}</div>
                <div>
                    has {anecdote.votes}
                    <button onClick={() => handleVote(anecdote)}>vote</button>
                </div>
            </div>
        ))
    )
}

export default AnecdoteList