import { useState } from "react"
import { useEffect } from "react"
import getWeather from "../services/weather"

const Weather = ({ countryName, lat, lon }) => {
    const [weather, setWeather] = useState(null)

    useEffect(
        () => {
            getWeather(lat, lon)
                .then(response => {
                    setWeather(response)
                })
        },
        []
    )
    return (
        <div>
            <h1>Weather in {countryName}</h1>
            {
                weather === null ? <p>Loading weather...</p> :
                    <>
                        <p>Temperature {weather.main.temp} Celcius</p>
                        <img
                            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                            alt={weather.weather[0].description}
                        />
                        <p>Wind {weather.wind.speed} m/s</p>
                    </>
            }
        </div>
    )
}

export default Weather