import { getToken } from './authToken'

import axios from 'axios'
const baseUrl = '/api/blogs'

const createBlog = async (newObject) => {
  const config = {
    headers: { Authorization: getToken() }
  }
  const response = await axios.post(baseUrl, newObject, config)
  return response.data
}

const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const update = async (id, blogObject) => {
  const config = {
    headers: { Authorization: getToken() }
  }
  const reponse = await axios.put(`${baseUrl}/${id}`, blogObject, config)
  return reponse.data

}

const remove = async (id) => {
  const config = {
    headers: { Authorization: getToken() }
  }

  const response = await axios.delete(`${baseUrl}/${id}`, config)
  return { status: response.status, id: id }
}

const addComment = async (blogId, comment) => {
  const config = {
    headers: { Authorization: getToken() }
  }
  const response = await axios.post(`${baseUrl}/${blogId}/comments`, { comment }, config)
  return response.data
}

export default { getAll, createBlog, update, remove, addComment}