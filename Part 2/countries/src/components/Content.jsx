import Country from "./Country"
import Countries from "./Countries"

const Content = ({ filteredCountries, selectCountry }) => {
    if (filteredCountries.length > 10) {
        return <p>Too many matches, specify another filter</p>
    }

    if (filteredCountries.length <= 10 && filteredCountries.length > 1) {
        return <Countries countries={filteredCountries} selectCountry={selectCountry} />;
    }

    if (filteredCountries.length === 1) {
        return <Country country={filteredCountries[0]} />
    }

    return <p>No matches</p>
}

export default Content