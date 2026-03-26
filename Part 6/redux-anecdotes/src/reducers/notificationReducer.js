import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
    name: 'notification',
    initialState: '',
    reducers: {
        setNotification(state, action) {
            return action.payload
        },
        removeNotification(state, action) {
            return ''
        }
    }
})

export const { setNotification, removeNotification } = notificationSlice.actions

let timeoutId
export const showNotification = (message, seconds) => {
    return (dispatch) => {
        dispatch(setNotification(message))

        if (timeoutId) {
            clearTimeout(timeoutId)
        }

        timeoutId = setTimeout(() => {
            dispatch(removeNotification())
        }, seconds * 1000)
    }
}
export default notificationSlice.reducer