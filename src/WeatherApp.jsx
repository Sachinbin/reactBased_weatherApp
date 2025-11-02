import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'

export default function WeatherApp() {
    const [weather, setWeather] = useState({
        city: "delhi",
        feelsLike: 31.13,
        humidity: 63,
        max: 28.79,
        min: 28.79,
        temp: 28.79,
        weather: "clear sky"
    })

    let updateInfo = (result) =>{
        setWeather(result)
    }
    return (
        <div>
            <SearchBox updateInfo={updateInfo}/>
            <hr /><hr />
            <InfoBox info={weather}/>
        </div>
    )
}