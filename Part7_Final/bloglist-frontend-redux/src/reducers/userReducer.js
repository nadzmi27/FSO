import { createSlice } from '@reduxjs/toolkit'
import loginService from '../services/login'
import blogService from '../services/blogs'

const userSlice = createSlice({
    name: 'user',
    initialState: null,
    reducers: {
        setUser(state, action) {
            return action.payload
        },
        removeUser() {
            return null
        }
    }

})

export const { setUser, removeUser } = userSlice.actions

export const loadUserFromStorage = () => {
    return (dispatch) => {
        const loggedUserJSON = window.localStorage.getItem('loggedBlogUser')
        if (loggedUserJSON) {
            const loggedUser = JSON.parse(loggedUserJSON)
            dispatch(setUser(loggedUser))
            blogService.setToken(loggedUser.token)
        }
    }
}

export const loginUser = (credentials) => {
    return async (dispatch) => {
        const user = await loginService.login(credentials)
        window.localStorage.setItem(
            'loggedBlogUser', JSON.stringify(user)
        )
        blogService.setToken(user.token)
        dispatch(setUser(user))
    }
}

export const logoutUser = () => {
    return (dispatch) => {
        dispatch(removeUser())
        blogService.setToken(null)
        window.localStorage.removeItem('loggedBlogUser')
    }
}

export default userSlice.reducer