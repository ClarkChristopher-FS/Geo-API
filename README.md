Geospatial Data API

Simple Express plus MongoDB project. Fetches weather data from Open-Meteo API and stores it in MongoDB. No API key needed.

Setup:

1. Add these to your .env file:
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/geospatial

2. Run these commands:
   npm install
   npm start

What this does:

- Connect Mongoose to MongoDB
- Use fetch to get weather data from Open-Meteo API
- Save weather data to MongoDB
- Get all saved data from MongoDB
- Get one data entry by ID

How to use the routes in Postman:

GET /api/geo-data?lat=35.7796&lon=-78.6382

- This fetches weather data from the API
- Put latitude and longitude in the URL after the ?
- Example: http://localhost:3000/api/geo-data?lat=35.7796&lon=-78.6382
- This will get weather for North Carolina

POST /api/geo-data

- This saves data to MongoDB
- Body example (make sure to use raw JSON in Postman):
  {
  "latitude": 35.7796,
  "longitude": -78.6382,
  "locationName": "Raleigh, NC",
  "weatherData": {
  "temp": 20,
  "description": "partly cloudy"
  }
  }
- This will save the data and give you back the ID

GET /api/geo-data

- This gets all the data you saved to MongoDB
- Just send GET request to http://localhost:3000/api/geo-data
- You can add dates to filter: ?startDate=2024-01-01&endDate=2024-12-31

GET /api/geo-data/:id

- This gets one data entry by its ID
- Example: http://localhost:3000/api/geo-data/65ce7399fac517c1c796486d
- Use the ID you got back from POST

Open-Meteo API info:

- Website: https://open-meteo.com/en/docs
- API URL: https://api.open-meteo.com/v1/forecast
- No API key needed, its free

Status codes you might see:

- 200 when something works
- 201 when you save something new
- 400 when you miss something required
- 404 when the id is not found
- 500 if something breaks on the server
