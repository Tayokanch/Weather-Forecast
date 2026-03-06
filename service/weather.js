import axios from 'axios'

export const weatherInfo = async (location, API_KEY) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`
    )

    return {
      message: `Weather for ${location} is ${response.data.main.temp}°C and it feels like ${response.data.main.feels_like}°C`,
      moreinfo: response.data.main
    }
  } catch (error) {
    console.error('Error fetching weather:', error.message)
    return { error: 'Could not fetch weather data' }
  }
}