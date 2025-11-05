const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());

const PORT = process.env.PORT || 3001;


app.get('/', (req, res) => {
    res.send("InfoHub backend is running");
});

app.get("/api/quote", (req, res) =>{
    const quotes = [
    "Believe in yourself and all that you are.",
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Stay positive, work hard, make it happen."
  ];

  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json({Quote: quotes[randomIndex]});

});

app.get("/api/weather", async(req, res)=>{
    const city = req.query.city || "Hyderabad";
    const API_Key = process.env.OPENWEATHER_API_KEY;
    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}&units=metric`
        );
        const data = response.data;
        res.json({
            city : data.name,
            temperature : data.main.temp,
            condition : data.weather[0].description,
        });
    }catch(error){
        console.error(
            "Error fetching weather", error
        );
        res.status(500).json({error: "UNable fetch weather data"});
    }
    
});

app.get("/api/currency", async(req, res)=>{
    const {from = "USD", to = "INR"} = req.query;
    try {
        const response = await axios.get(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const rate = response.data.rates[to];
        if (!rate){
            return res.status(404).json({error: "Invalid currency code"});
        }
        res.json({
            from, 
            to,
            rate,
            message : `1 ${from} = ${rate} ${to}`,
        });

    }catch(error){
        console.error( error );
        res.status(500).json({error: "Unable to fetch currency data"});
    }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



