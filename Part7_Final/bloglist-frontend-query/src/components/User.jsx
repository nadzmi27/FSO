import { useParams } from 'react-router-dom'
import { useUsers } from '../hooks/useUsers'

const User = () => {
  const { id } = useParams()
  const usersQuery = useUsers()

  if (usersQuery.isPending) return <div>loading...</div>
  if (usersQuery.isError) return <div>error</div>

  const user = usersQuery.data.find(u => u.id === id)

  if (!user) return <div>user not found</div>

  return (
    <div>
      <h2>{user.name || user.username}</h2>

      <h3>added blogs</h3>
      <ul>
        {user.blogs.map(blog => (
          <li key={blog.id}>
            {blog.title}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default User
