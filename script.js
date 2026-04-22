  const API_KEY = "8e4de7ccc613fd5e5800a2919df75d61";
  
  const input = document.querySelector(".input")
  const searchBtn = document.querySelector(".search-btn")
  const cityName = document.querySelector(".city-name")
  const degree = document.querySelector(".degree")
  const status = document.querySelector(".status")
  const emojis = document.querySelector(".emojis")
  const infoValues = document.querySelectorAll(".info-value")
  const times = document.querySelectorAll(".time strong")

  searchBtn.addEventListener("click",getWeather)

  async function getWeather() {
    try {
      
  
    const city = input.value
      if (city === "") {
      alert("Please enter a city name")
      return;
    }

    // console.log(city);
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
      const response = await fetch(url)
      const data = await response.json()

        if (data.cod === "404" || data.cod === 404) {
      alert("City not found!")
      return;
    }  

      
    cityName.textContent = data.name
    degree.textContent = Math.round(data.main.temp) + "°"
    status.textContent = data.weather[0].main
      const weatherType = data.weather[0].main
    setEmoji(weatherType)
    
    

    const weatherData = [
      Math.round(data.main.feels_like) + "°",
      data.main.humidity + "%",
      data.wind.speed + " km/h",
      data.visibility / 1000 + " km"
    ]


    infoValues.forEach(function(card, index) {
    card.textContent = weatherData[index] 
    })

    

    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString()
    const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString()

    times[0].textContent = sunrise
    times[1].textContent = sunset
    times[2].textContent =
      Math.round(data.main.temp_max) + "° / " +
      Math.round(data.main.temp_min) + "°"
        } catch (error) {
      alert("Api failed or No internet connection ")
      console.log(error);
      
      
    }

  }


     function setEmoji(weatherType) {
  if (weatherType === "Clear") emojis.textContent = "☀️"
  else if (weatherType === "Clouds") emojis.textContent = "☁️"
  else if (weatherType === "Rain") emojis.textContent = "🌧️"
  else if (weatherType === "Snow") emojis.textContent = "❄️"
  else emojis.textContent = "🌤️"
} 

