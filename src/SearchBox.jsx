import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import "./SearchBox.css";
import {useState} from "react";

export default function SearchBox({updateInfo}){

 let [city, setCity] = useState("");
 let [error, setError] = useState(false);

// const API_URL = "https://api.openweathermap.org/geo/1.0/direct";

const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const API_KEY = "f5ba95882abd4a900e096309e77ecca9";

let getWeatherInfo = async (CityName)=>{
   try{
         let response =   await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
        let jsonResponse =  await response.json();
        console.log(jsonResponse);
  let result = {
    City: CityName,
    temp: jsonResponse.main.temp,
    tempMin: jsonResponse.main.temp_min,
    tempMax : jsonResponse.main.temp_max,
    humidity : jsonResponse.main.humidity,
    feelsLike : jsonResponse.main.feelsLike,
    Weather : jsonResponse.weather[0].description,
  }
  console.log(result);
  return result;
   } catch (err){
         throw err;
   }

}
   

    let handleChange = (evt) =>{
         setCity(evt.target.value)
    }

      let handleSubmit =async (evt) =>{
        try{
             evt.preventDefault();
             let cityName = city;
            //  console.log(city);
            setCity("");

    let newInfo = await getWeatherInfo(cityName);
    updateInfo(newInfo);
    } catch(err) {
            setError(true);
    }
        }
      

    return(

   <div className='SearchBox'>
     <h3>Search the Weather</h3>
       <form onSubmit={handleSubmit}>
         <TextField id="City" label="City Name" variant="outlined" required value ={city} onChange={handleChange} />
            <br></br>             <br></br>
        <Button variant="contained" endIcon={<SendIcon />} type='submit'> Search </Button>
           
           {error && <p style={{color:"red",marginTop:"10px"}}>No Such Place Exists!!</p>}
       </form>
   </div>
    )
}