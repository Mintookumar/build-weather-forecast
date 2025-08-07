// button

let btn = document.querySelector(".btn");
let text = document.querySelector(".text");
let cityname = document.querySelector(".name");
let lat = document.querySelector(".lat");
let state = document.querySelector(".location");


window.onload = function () {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
  } else {
    alert("Geolocation is not supported by your browser");
  }
};


// current location weather
let currentLocation = document.querySelector(".currentLocation");
currentLocation.addEventListener("click", () => {
  navigator.geolocation.getCurrentPosition(success, error);
});

function success(position) {
  // console.log("letitude :-",position.coords.latitude);
  //   console.log("longitude :-", position.coords.longitude);

  weatherData(position.coords.latitude, position.coords.longitude);
}

function error() {
  console.log("get an error location not found!");
}

// weather function

async function weatherData(lat, long) {
  let URL = `http://api.weatherapi.com/v1/forecast.json?key=7a1f8a491cb848caadb25846250608&q=${lat},${long}&days=5`;

  let response = await fetch(URL);
  let data = await response.json();

  // let me think later on this
  text.innerHTML = `${data.current.condition.text}`;
  cityname.innerHTML = ` ${data.location.name} `;
  lat.innerHTML = `${data.location.lat}<sup>o</sup> c`;
  state.innerHTML = `${data.location.region}`;

  // ForeCast Information Cards
  let day = document.querySelectorAll(".foreCastDay");
  let humidity = document.querySelectorAll(".avgHumidity");
  let temp = document.querySelectorAll(".avgTemp_c");
  let km = document.querySelectorAll(".avgVis_Km");

  // forecast date

  day[0].innerHTML = `${data.forecast.forecastday[0].date}`;
  day[1].innerHTML = `${data.forecast.forecastday[1].date}`;
  day[2].innerHTML = `${data.forecast.forecastday[2].date}`;
  day[3].innerHTML = `${data.forecast.forecastday[3].date}`;
  day[4].innerHTML = `${data.forecast.forecastday[4].date}`;

  // forcast humidity
  humidity[0].innerHTML = `${data.forecast.forecastday[0].day.avghumidity}%`;
  humidity[1].innerHTML = `${data.forecast.forecastday[1].day.avghumidity}%`;
  humidity[2].innerHTML = `${data.forecast.forecastday[2].day.avghumidity}%`;
  humidity[3].innerHTML = `${data.forecast.forecastday[3].day.avghumidity}%`;
  humidity[4].innerHTML = `${data.forecast.forecastday[4].day.avghumidity}%`;

  // temp_c
  temp[0].innerHTML = `${data.forecast.forecastday[0].day.avgtemp_c}<sup>o</sup> c`;
  temp[1].innerHTML = `${data.forecast.forecastday[1].day.avgtemp_c}<sup>o</sup> c`;
  temp[2].innerHTML = `${data.forecast.forecastday[2].day.avgtemp_c}<sup>o</sup> c`;
  temp[3].innerHTML = `${data.forecast.forecastday[3].day.avgtemp_c}<sup>o</sup> c`;
  temp[4].innerHTML = `${data.forecast.forecastday[4].day.avgtemp_c}<sup>o</sup> c`;

  // wind Speed
  km[0].innerHTML = `${data.forecast.forecastday[0].day.avgvis_km} km/h`;
  km[1].innerHTML = `${data.forecast.forecastday[1].day.avgvis_km} km/h`;
  km[2].innerHTML = `${data.forecast.forecastday[2].day.avgvis_km} km/h`;
  km[3].innerHTML = `${data.forecast.forecastday[3].day.avgvis_km} km/h`;
  km[4].innerHTML = `${data.forecast.forecastday[4].day.avgvis_km} km/h`;
}

// get serching location
// search weather
btn.addEventListener("click", getWeather);
async function getWeather() {
  let search = document.querySelector(".weatherSearch");
  let print = search.value;

  let URL = `http://api.weatherapi.com/v1/forecast.json?key=7a1f8a491cb848caadb25846250608&q=${print}&days=5`;
try{
  let response = await fetch(URL);
  let data = await response.json();

  // let me think later on this
  text.innerHTML = `${data.current.condition.text}`;
  cityname.innerHTML = ` ${data.location.name} `;
  lat.innerHTML = `${data.location.lat}<sup>o</sup> c`;
  state.innerHTML = `${data.location.region}`;

  // ForeCast Information Cards
  let day = document.querySelectorAll(".foreCastDay");
  let humidity = document.querySelectorAll(".avgHumidity");
  let temp = document.querySelectorAll(".avgTemp_c");
  let km = document.querySelectorAll(".avgVis_Km");

  // forecast date

  day[0].innerHTML = `${data.forecast.forecastday[0].date}`;
  day[1].innerHTML = `${data.forecast.forecastday[1].date}`;
  day[2].innerHTML = `${data.forecast.forecastday[2].date}`;
  day[3].innerHTML = `${data.forecast.forecastday[3].date}`;
  day[4].innerHTML = `${data.forecast.forecastday[4].date}`;

  // forcast humidity
  humidity[0].innerHTML = `${data.forecast.forecastday[0].day.avghumidity}%`;
  humidity[1].innerHTML = `${data.forecast.forecastday[1].day.avghumidity}%`;
  humidity[2].innerHTML = `${data.forecast.forecastday[2].day.avghumidity}%`;
  humidity[3].innerHTML = `${data.forecast.forecastday[3].day.avghumidity}%`;
  humidity[4].innerHTML = `${data.forecast.forecastday[4].day.avghumidity}%`;

  // temp_c
  temp[0].innerHTML = `${data.forecast.forecastday[0].day.avgtemp_c}<sup>o</sup> c`;
  temp[1].innerHTML = `${data.forecast.forecastday[1].day.avgtemp_c}<sup>o</sup> c`;
  temp[2].innerHTML = `${data.forecast.forecastday[2].day.avgtemp_c}<sup>o</sup> c`;
  temp[3].innerHTML = `${data.forecast.forecastday[3].day.avgtemp_c}<sup>o</sup> c`;
  temp[4].innerHTML = `${data.forecast.forecastday[4].day.avgtemp_c}<sup>o</sup> c`;

  // wind Speed
  km[0].innerHTML = `${data.forecast.forecastday[0].day.avgvis_km} km/h`;
  km[1].innerHTML = `${data.forecast.forecastday[1].day.avgvis_km} km/h`;
  km[2].innerHTML = `${data.forecast.forecastday[2].day.avgvis_km} km/h`;
  km[3].innerHTML = `${data.forecast.forecastday[3].day.avgvis_km} km/h`;
  km[4].innerHTML = `${data.forecast.forecastday[4].day.avgvis_km} km/h`;
}catch(error){
 alert("please enter the valid location")
  
}
}
