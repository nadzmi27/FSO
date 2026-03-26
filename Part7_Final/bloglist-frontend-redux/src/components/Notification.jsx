import { useSelector } from 'react-redux'

const Notification = () => {
  const { message, messageType } = useSelector(state =>
    state.notification
  )

  return message && <div className={messageType}>{message}</div>
}

export default Notification
