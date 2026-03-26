import { useContext } from 'react'
import { NotificationContext } from '../NotificationContext'

export const useNotification = () => {
  const [, dispatch] = useContext(NotificationContext)

  const showNotification = (message) => {
    dispatch({ type: 'SHOW', payload: message })

    setTimeout(() => {
      dispatch({ type: 'CLEAR' })
    }, 5000)
  }

  return { showNotification }
}
