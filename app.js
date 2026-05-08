

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${'city'}&appid=${'d8a0c1c0feb0651b69da957bb85c7d4d'}`)
.then(res => res.json())
.then(data => console.log(data))    


function getWeather(){
  let cityInput = document.getElementById('city')
  let city = cityInput.value

  
cityInput.value = ""
result.innerHTML = "Loading..."
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'d8a0c1c0feb0651b69da957bb85c7d4d'}`)
.then(res => res.json())
.then(data => { console.log(data) 

  let sunrise = new Date(data.sys.sunrise * 1000)
  let time = sunrise.getHours() + ":" + sunrise.getMinutes()
  let sunset = new Date(data.sys.sunset * 1000)
  let time1 = sunset.getHours() + ":" + sunset.getMinutes()
  
let result = document.getElementById('result')
result.innerHTML = `${data.name}`
result.innerHTML = `<p> temp: ${Math.round(data.main.temp - 273.15)}°C
${data.weather[0].description}</p>

<p> Max-Temp : ${Math.round(data.main.temp_max - 273.15)}°C</p>
<p> Min-Temp : ${Math.round(data.main.temp_min - 273.15)}°C </p>
<p>Wind : ${data.wind.speed} km/h </p>
   <div class="d-flex gap-2 justify-content-center">
   <p>Sunrise : ${time}</p>
 <p>Sunset : ${time1}</p>
</div>`

result.style.color = 'white'

})


}
