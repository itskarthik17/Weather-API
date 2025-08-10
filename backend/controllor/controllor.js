import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const API_KEY = process.env.API_KEY;

export const post = (req, res) => {
  console.log("Hello world");
};

export const fetchWeather = async (req, res) => {
  try {
    const { city } = req.params;
    console.log(city);
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric",
        },
      }
    );

    const weather = {
      city: response.data.name,
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      conditions: response.data.weather[0].description,
    };

    res.json(weather);
    console.log(weather);
  } catch (error) {
    res.status(500).json({ message: "Error fetching weather data" });
  }
};
