import { Link } from 'react-router-dom'
import { useUsers } from '../hooks/useUsers'

const Users = () => {
  const usersQuery = useUsers()

  if (usersQuery.isPending) return <div>loading...</div>
  if (usersQuery.isError) return <div>error loading users</div>

  const users = usersQuery.data

  return (
    <div>
      <h2>Users</h2>

      <table>
        <thead>
          <tr>
            <th></th>
            <th>blogs created</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>
                <Link to={`/users/${user.id}`}>
                  {user.name || user.username}
                </Link>
              </td>
              <td>{user.blogs.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Users
