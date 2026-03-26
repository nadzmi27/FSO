import { useState } from 'react'
import { useEffect } from 'react'
import countries from './services/countries'
import Content from './components/content'

import FilterCountry from './components/FilterCountry'

function App() {
  const [allCountries, setAllCountries] = useState([])
  const [filterCountry, setFindCountry] = useState("")
  const [filteredCountries, setFilteredCountries] = useState([])

  useEffect(
    () => {
      countries.getAll()
        .then(countriesData => {
          setAllCountries(countriesData)
        }
        )
    }, []
  )

  const handleFilterCountry = (event) => {
    setFindCountry(event.target.value)
    const countries = allCountries.filter(country =>
    country.name.common.trim().toLowerCase().includes(event.target.value.trim().toLowerCase())
  )
    setFilteredCountries(countries)
  }

  const selectCountry = (country) => {
    setFilteredCountries([country])
  }

  return (
    <>
      <div>
        <FilterCountry filterCountry={filterCountry} handleFilterCountry={handleFilterCountry} />
      </div>
      <div>
        <Content filteredCountries={filteredCountries} selectCountry={selectCountry} />
      </div>
    </>
  )
}

export default App
