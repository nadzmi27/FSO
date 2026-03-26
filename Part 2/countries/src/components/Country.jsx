import Weather from "./Weather"

const Country = ({ country }) => {
    return (
        <div>
            <h1>{country.name.common}</h1>
            <div>
                Capital {country.capital} 
                <br />
                Area {country.area}
            </div>
            <div>
                <h2>Languages</h2>
                <ul>
                    {Object.values(country.languages).map(language => <li key={language}>{language}</li>)}
                </ul>
            </div>
            <div>
                <img src={country.flags.png} alt={country.flags.alt} />
            </div>
            <div>
                <Weather countryName={country.name.common} lat={country.latlng[0]} lon={country.latlng[1]} />
            </div>
        </div>
    )
}

export default Country