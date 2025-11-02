import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';
import Alert from '@mui/material/Alert';




export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false)


    const API_URL = "https://api.openweathermap.org/data/2.5/weather"
    const API_KEY = 'b7faea6a797db3716042d9e712c3d390'


    const getWeatherInfo = async () => {
        try {
            let respone = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let jsonRespone = await respone.json();
            let result = {
                city: city,
                feelsLike: jsonRespone.main.feels_like,
                humidity: jsonRespone.main.humidity,
                temp: jsonRespone.main.temp,
                max: jsonRespone.main.temp_max,
                min: jsonRespone.main.temp_min,
                weather: jsonRespone.weather[0].description,
            }
            console.log(result);
            return result;
        } catch (error) {
            throw error;
        }

    }
    let handleChange = async (e) => {
        setCity(e.target.value)
    }
    let handleSub = async (e) => {
        try {
            e.preventDefault();
            console.log(city)
            setCity("")
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo)
        } catch (error) {
            setError(true)
        }
    }

    return (
        <div className="searchBox">
            <h3>Search Weather Based on City</h3>
            <form action="" onSubmit={handleSub}>
                <TextField
                    id="city"
                    label="City name"
                    variant="outlined"
                    value={city}
                    onChange={handleChange} />
                <br /><br />

                <Button
                    variant="contained"
                    type='submit'>
                    Search
                </Button>
                <br /><br />
                {error &&  <Alert severity="error">No such a place exist in this API..</Alert>}
            </form>
            <br />

        </div>
    )
}