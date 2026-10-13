# Weather App

A browser-based weather app. Search any city to see current conditions and a 5-day forecast.

## Features

- City search with input validation and a "city not found" message
- Current temperature, daily low, conditions and "real feel"
- UV index with a plain-language level (low to extremely high)
- 5-day forecast; click any day to expand its min/max temperature and conditions
- Remembers your last searched city using `localStorage`

## Tech stack

- Vanilla JavaScript (`fetch`, `async/await`, DOM manipulation)
- [Visual Crossing Timeline Weather API](https://www.visualcrossing.com/weather-api)
- HTML and CSS
- Jest and Babel for testing

## Running it locally

1. Clone the repo:
```
   git clone https://github.com/AnaJ-dev/weather-app.git
   cd weather-app
```
2. The app uses a free Visual Crossing API key. To use your own, replace the key in `javascript.js`.
3. Open `index.html` in your browser.

## What I practised

Calling a REST API, handling errors and bad input, turning JSON into UI, and persisting state in the browser.
