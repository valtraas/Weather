import axios from 'axios'

const api_key = process.env.EXPO_PUBLIC_WEATHER_API_KEY
const base_url = process.env.EXPO_PUBLIC_WEATHER_BASE_URL
export const foreCastEndpoint = async ({ city, days }: any) => {
    try {
        const response = await axios.get(`${base_url}/forecast.json`, {
            params: {
                key: api_key,
                q: city,
                aqi: 'no',
                days: days,
                alerts:'no'

            }
        })
        return response.data
    } catch (err) {
        console.log("Error : ", err)
    }
}

export const locationsEndpoint = async ({ location }: any) => {
    try {
        const response = await axios.get(`${base_url}/search.json`, {
            params: {
                key: api_key,
                q: location
            }
        })
        return response.data
    } catch (err) {
        console.error("Error : ", err)
    }
}