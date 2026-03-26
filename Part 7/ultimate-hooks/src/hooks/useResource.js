import { useState, useEffect, useRef } from 'react'
import axios from 'axios'

const useResource = (baseUrl) => {
  const [resources, setResources] = useState([])
  const tokenRef = useRef(null)

  useEffect(() => {
    getAll()
  }, [baseUrl])

  const setToken = newToken => {
    tokenRef.current = `bearer ${newToken}`
  }

  const getAll = async () => {
    const response = await axios.get(baseUrl)
    setResources(response.data)
    return response.data
  }

  const create = async (newObject) => {
    const config = tokenRef.current
      ? { headers: { Authorization: tokenRef.current } }
      : {}

    const response = await axios.post(baseUrl, newObject, config)

    setResources(resources.concat(response.data))
    return response.data
  }

  const update = async (id, newObject) => {
    const response = await axios.put(`${baseUrl}/${id}`, newObject)

    setResources(
      resources.map(r => r.id === id ? response.data : r)
    )

    return response.data
  }

  const service = {
    getAll,
    create,
    update,
    setToken
  }

  return [resources, service]
}

export default useResource