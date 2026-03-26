import { useContext } from 'react'
import { NotificationContext } from '../contexts/NotificationContext'

export const useNotification = () => {
    const { notificationDispatch } = useContext(NotificationContext)

    const showNotification = (message, messageType) => {
        notificationDispatch({ type: 'SHOW', payload: { message: message, messageType: messageType } })

        setTimeout(() => {
            notificationDispatch({ type: 'CLEAR' })
        }, 5000)
    }

    return { showNotification }
}
