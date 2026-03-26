import { createContext, useReducer } from "react";

const initialState = {
    message: null,
    messageType: null
}

const notificationReducer = (state, action) => {
    switch (action.type) {
        case 'SHOW':
            return {
                message: action.payload.message,
                messageType: action.payload.messageType
            }
        case 'CLEAR':
            return initialState
        default:
            return state
    }
}

export const NotificationContext = createContext()

export const NotificationProvider = ({ children }) => {
    const [notification, notificationDispatch] = useReducer(notificationReducer, initialState)

    return (
        <NotificationContext.Provider value={{ notification, notificationDispatch }}>
            {children}
        </NotificationContext.Provider>
    )
}
