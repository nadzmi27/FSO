import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
    name: 'notification',
    initialState: {
        message: '',
        messageType: ''
    },
    reducers: {
        setNotification(state, action) {
            state.message = action.payload.message
            state.messageType = action.payload.messageType
        },
        removeNotification(state, action) {
            state.message = ''
            state.messageType = ''
        }
    }
})

export const { setNotification, removeNotification } = notificationSlice.actions

let timeOutId
export const showNotification = (message, messageType, seconds = 5) => {
    return (dispatch) => {
        dispatch(setNotification({message, messageType}))

        if (timeOutId) {
            clearTimeout(timeOutId)
        }

        timeOutId = setTimeout(() => {
            dispatch(removeNotification())
        }, seconds * 1000)
    }
}

export default notificationSlice.reducer
