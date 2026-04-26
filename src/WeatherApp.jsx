 import SearchBox from './SearchBox';
 import { useState } from 'react';

 import InfoBox from './InfoBox'

export default function WeatherApp(){

    const [weatherInfo, setWeatherInfo] = useState({
         City: "Delhi",
                feelsLike: 24.84,
                temp: 25.04,
                tempMin: 25.05,
                tempMax: 25.05,
                humidity: "haze",
                feelslike: 28.79,
                weather: "haze"
    });

    let updateInfo =(newInfo) => {
        setWeatherInfo(newInfo);
    }

return(
 <div>
    <h1 style={{marginTop: '10px'}}>Weather App </h1>
     <SearchBox updateInfo={updateInfo}/>
     <InfoBox info={weatherInfo}/>
  </div>
)
}