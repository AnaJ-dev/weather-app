const weatherCityH1 = document.querySelector('.weatherClass')
const mainContrainer = document.querySelector('.containerMain')
const locationSelector = document.querySelector('.locationDiv')
const tempSelector = document.querySelector('.tempDiv')
const tempMinSelector = document.querySelector('.tempMin')
const conditionSelector = document.querySelector('.conditionDiv')
const feelsLikeSelector = document.querySelector('.feelsLikeDiv')
const uvIndexSelector = document.querySelector('.uvDIV')


const searchSelectorBtn = document.querySelector('.searchLocation')
const inputSelector = document.querySelector('#enterLoc')


const forCastContainerSelector = document.querySelector('.forCastContainer')
const forCastTodaySelector = document.querySelector('.todayForecast')
const forCastOneSelector = document.querySelector('.dayOneForecast')
const forCastTwoSelector = document.querySelector('.dayTwoForecast')
const forCastThreeSelector = document.querySelector('.dayThreeForecast')
const forCastFourSelector = document.querySelector('.dayFourForecast')


let currentWeatherData = {}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short'
    })
}


function addCity() {
    searchSelectorBtn.addEventListener('click', (e) => {
        e.preventDefault()
        let userEnteredCity = inputSelector.value.trim()
        console.log('button clicked')

        if (userEnteredCity === '') {
            inputSelector.setCustomValidity('City is required')
            inputSelector.reportValidity()
        }
        else {
            inputSelector.setCustomValidity('')
            asyncTesing(userEnteredCity)
        }
    })
}



function renderLogic(
    weatherLoc,
    weatherTemp,
    weatherTempMin,
    weatherCondition,
    weatherfeelsLike,
    uvindexStatus,
    uvStatus,
    todayMin,
    todayMax,
    todayRain,
    weatherForecastDayZero,
    weatherForecastDayOne,
    weatherForecastDayTwo,
    weatherForecastDayThree,
    weatherForecastDayFour,
    dateFor0,
    dateFor1,
    dateFor2,
    dateFor3,
    dateFor4
) {
    forCastTodaySelector.classList.remove('expanded')
    forCastOneSelector.classList.remove('expanded')
    forCastTwoSelector.classList.remove('expanded')
    forCastThreeSelector.classList.remove('expanded')
    forCastFourSelector.classList.remove('expanded')

    locationSelector.textContent = weatherLoc
    tempSelector.textContent = `Current temperature: ${weatherTemp}°C`
    tempMinSelector.textContent = `Daily low: ${weatherTempMin}°C`
    conditionSelector.textContent = `Current weather conditions: ${weatherCondition} `
    feelsLikeSelector.textContent = `Real feel: ${weatherfeelsLike}°C`
    uvIndexSelector.textContent = `Current UV index is ${uvStatus}: ${uvindexStatus}`

    forCastTodaySelector.textContent = `Today: ${weatherForecastDayZero}°C`
    forCastOneSelector.textContent = `${dateFor1}: ${weatherForecastDayOne}°C`
    forCastTwoSelector.textContent = `${dateFor2}: ${weatherForecastDayTwo}°C`
    forCastThreeSelector.textContent = `${dateFor3}: ${weatherForecastDayThree}°C`
    forCastFourSelector.textContent = `${dateFor4}: ${weatherForecastDayFour}°C`
}


function expandForecast() {
    forCastTodaySelector.addEventListener('click', e => {
        e.preventDefault()

        forCastTodaySelector.classList.toggle('expanded')

        if (forCastTodaySelector.classList.contains('expanded')) {
            forCastTodaySelector.innerHTML = `
                <div>Today: ${currentWeatherData.weatherForecastDayZero}°C</div>
                <div>Min temperature: ${currentWeatherData.todayMin}°C</div>
                <div>Max temperature: ${currentWeatherData.todayMax}°C</div>
                <div>Weather conditions: ${currentWeatherData.todayRain}</div>
            `
        } else {
            forCastTodaySelector.textContent = `Today: ${currentWeatherData.weatherForecastDayZero}°C`
        }
    })
}


function expandForecastDay1() {
    forCastOneSelector.addEventListener('click', e => {
        e.preventDefault()

        forCastOneSelector.classList.toggle('expanded')

        if (forCastOneSelector.classList.contains('expanded')) {
            forCastOneSelector.innerHTML = `
                <div>${currentWeatherData.dateFor1}: ${currentWeatherData.weatherForecastDayOne}°C</div>
                <div>Min temperature: ${currentWeatherData.tomorrowMin}°C</div>
                <div>Max temperature: ${currentWeatherData.tomorrowMax}°C</div>
                <div>Weather conditions: ${currentWeatherData.tomorrowCond}</div>
            `
        } else {
            forCastOneSelector.textContent = `${currentWeatherData.dateFor1}: ${currentWeatherData.weatherForecastDayOne}°C`
        }
    })
}


function expandForecastDay2() {
    forCastTwoSelector.addEventListener('click', e => {
        e.preventDefault()

        forCastTwoSelector.classList.toggle('expanded')

        if (forCastTwoSelector.classList.contains('expanded')) {
            forCastTwoSelector.innerHTML = `
                <div>${currentWeatherData.dateFor2}: ${currentWeatherData.weatherForecastDayTwo}°C</div>
                <div>Min temperature: ${currentWeatherData.dayTwoMin}°C</div>
                <div>Max temperature: ${currentWeatherData.dayTwoMax}°C</div>
                <div>Weather conditions: ${currentWeatherData.dayTwoCond}</div>
            `
        } else {
            forCastTwoSelector.textContent = `${currentWeatherData.dateFor2}: ${currentWeatherData.weatherForecastDayTwo}°C`
        }
    })
}


function expandForecastDay3() {
    forCastThreeSelector.addEventListener('click', e => {
        e.preventDefault()

        forCastThreeSelector.classList.toggle('expanded')

        if (forCastThreeSelector.classList.contains('expanded')) {
            forCastThreeSelector.innerHTML = `
                <div>${currentWeatherData.dateFor3}: ${currentWeatherData.weatherForecastDayThree}°C</div>
                <div>Min temperature: ${currentWeatherData.daythreeMin}°C</div>
                <div>Max temperature: ${currentWeatherData.daythreeMax}°C</div>
                <div>Weather conditions: ${currentWeatherData.dayThreeCond}</div>
            `
        } else {
            forCastThreeSelector.textContent = `${currentWeatherData.dateFor3}: ${currentWeatherData.weatherForecastDayThree}°C`
        }
    })
}


function expandForecastDay4() {
    forCastFourSelector.addEventListener('click', e => {
        e.preventDefault()

        forCastFourSelector.classList.toggle('expanded')

        if (forCastFourSelector.classList.contains('expanded')) {
            forCastFourSelector.innerHTML = `
                <div>${currentWeatherData.dateFor4}: ${currentWeatherData.weatherForecastDayFour}°C</div>
                <div>Min temperature: ${currentWeatherData.daytfourMin}°C</div>
                <div>Max temperature: ${currentWeatherData.dayfourMax}°C</div>
                <div>Weather conditions: ${currentWeatherData.dayfourCond}</div>
            `
        } else {
            forCastFourSelector.textContent = `${currentWeatherData.dateFor4}: ${currentWeatherData.weatherForecastDayFour}°C`
        }
    })
}


const asyncTesing = async (location) => {
    try {
        const fetchUrl = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=EAKF3L5MATY6J4M6RTGRQPYDE`)

        if (!fetchUrl.ok) {
            alert('City not found, try again')
            return
        }

        const dataFromFetch = await fetchUrl.json()
        console.log(dataFromFetch)

        if (
            dataFromFetch.currentConditions === '' ||
            dataFromFetch.currentConditions === undefined ||
            dataFromFetch.currentConditions === null
        ) {
            alert('City not found')
            return
        }

        const weatherLoc = dataFromFetch.address
        locationSelector.textContent = weatherLoc

        const weatherTemp = Math.floor(dataFromFetch.currentConditions.temp)
        const weatherTempMin = Math.floor(dataFromFetch.days[0].tempmin)
        const weatherCondition = dataFromFetch.currentConditions.conditions
        const weatherfeelsLike = Math.floor(dataFromFetch.currentConditions.feelslike)
        const uvindexStatus = dataFromFetch.currentConditions.uvindex

        let uvStatus
        if (uvindexStatus <= 2) {
            uvStatus = 'low'
        }
        else if (uvindexStatus >= 3 && uvindexStatus <= 5) {
            uvStatus = 'moderate'
        }
        else if (uvindexStatus >= 6 && uvindexStatus <= 7) {
            uvStatus = 'high'
        }
        else if (uvindexStatus >= 8 && uvindexStatus <= 10) {
            uvStatus = 'very high'
        }
        else if (uvindexStatus >= 11) {
            uvStatus = 'extremely high'
        }

        const weatherForecastDayZero = Math.floor(dataFromFetch.days[0].tempmax)
        const todayMin = Math.floor(dataFromFetch.days[0].tempmin)
        const todayMax = Math.floor(dataFromFetch.days[0].tempmax)
        const todayRain = dataFromFetch.days[0].conditions

        const weatherForecastDayOne = Math.floor(dataFromFetch.days[1].tempmax)
        const tomorrowMin = Math.floor(dataFromFetch.days[1].tempmin)
        const tomorrowMax = Math.floor(dataFromFetch.days[1].tempmax)
        const tomorrowCond = dataFromFetch.days[1].conditions

        const weatherForecastDayTwo = Math.floor(dataFromFetch.days[2].tempmax)
        const dayTwoMin = Math.floor(dataFromFetch.days[2].tempmin)
        const dayTwoMax = Math.floor(dataFromFetch.days[2].tempmax)
        const dayTwoCond = dataFromFetch.days[2].conditions

        const weatherForecastDayThree = Math.floor(dataFromFetch.days[3].tempmax)
        const daythreeMin = Math.floor(dataFromFetch.days[3].tempmin)
        const daythreeMax = Math.floor(dataFromFetch.days[3].tempmax)
        const dayThreeCond = dataFromFetch.days[3].conditions

        const weatherForecastDayFour = Math.floor(dataFromFetch.days[4].tempmax)
        const daytfourMin = Math.floor(dataFromFetch.days[4].tempmin)
        const dayfourMax = Math.floor(dataFromFetch.days[4].tempmax)
        const dayfourCond = dataFromFetch.days[4].conditions

        const dateFor0 = formatDate(dataFromFetch.days[0].datetime)
        const dateFor1 = formatDate(dataFromFetch.days[1].datetime)
        const dateFor2 = formatDate(dataFromFetch.days[2].datetime)
        const dateFor3 = formatDate(dataFromFetch.days[3].datetime)
        const dateFor4 = formatDate(dataFromFetch.days[4].datetime)

        currentWeatherData = {
            weatherForecastDayZero,
            todayMin,
            todayMax,
            todayRain,

            weatherForecastDayOne,
            tomorrowMin,
            tomorrowMax,
            tomorrowCond,
            dateFor1,

            weatherForecastDayTwo,
            dayTwoMin,
            dayTwoMax,
            dayTwoCond,
            dateFor2,

            weatherForecastDayThree,
            daythreeMin,
            daythreeMax,
            dayThreeCond,
            dateFor3,

            weatherForecastDayFour,
            daytfourMin,
            dayfourMax,
            dayfourCond,
            dateFor4
        }

        renderLogic(
            weatherLoc,
            weatherTemp,
            weatherTempMin,
            weatherCondition,
            weatherfeelsLike,
            uvindexStatus,
            uvStatus,
            todayMin,
            todayMax,
            todayRain,
            weatherForecastDayZero,
            weatherForecastDayOne,
            weatherForecastDayTwo,
            weatherForecastDayThree,
            weatherForecastDayFour,
            dateFor0,
            dateFor1,
            dateFor2,
            dateFor3,
            dateFor4
        )

        inputSelector.value = ''

        let convertIntoString = JSON.stringify(location)
        localStorage.setItem("cityToLocale", convertIntoString)
    }

    catch (error) {
        console.log(error)
    }
}


addCity()
expandForecast()
expandForecastDay1()
expandForecastDay2()
expandForecastDay3()
expandForecastDay4()


let convertDataToLocale = localStorage.getItem("cityToLocale")
let readSavedLocalData = JSON.parse(convertDataToLocale)
if (readSavedLocalData !== null) {
    asyncTesing(readSavedLocalData)
}
else {
    alert('please enter the city')
}