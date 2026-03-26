const Countries = ({ countries, selectCountry }) => {
    return (
        countries.map(country =>
            <div key={country.name.common}>
                {country.name.common} <button onClick={() => selectCountry(country)}> Show </button>
            </div>
        )
    )
}

export default Countries