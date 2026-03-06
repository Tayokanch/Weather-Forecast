
import { weatherInfo } from '../service/weather.js';
import dotenv from 'dotenv'

dotenv.config()

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error('Secret not found');
}
export const getWeather = async(req, res)=>{
    const {location}= req.params
    try{
        const response =await weatherInfo(location, API_KEY)
        return res.status(200).json({response})
    }catch(err){
        return res.status(404).json({error: `Unable to get ${location} weather information, please try again`})
    }
}