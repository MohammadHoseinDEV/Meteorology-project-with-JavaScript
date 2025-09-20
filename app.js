import getWeatherData from "./utils/httpReq.js";
import getDay from "./utils/customDate.js";
import { removeModal, showModal } from "./utils/modal.js";

const searchInput = document.querySelector("input");
const searchButton = document.querySelector("button");
const weatherCurrent = document.getElementById("weather");
const forecastCurrent = document.getElementById("forecast");
const getLoacation = document.getElementById("location");
const modalButton = document.getElementById("modal-button");

const renderWeatherCurrent = (data) => {
  if (!data) return;
  const weatherJSx = `
  <h2>${data.name}, ${data.sys.country}</h2>
  <div id="main">

  <img src="https://openweathermap.org/img/w/${
    data.weather[0].icon
  }.png" alt="weather icon"/>

  <span>${data.weather[0].main}</span>
  <span>${Math.round(data.main.temp)} °C</span>
  </div>
  <div id="info">
  <p>Humidity : <span>${data.main.humidity} %</span></p>
  <p>Wind Speed : <span>${data.wind.speed} m/s</span></p>
  </div>
  `;
  weatherCurrent.innerHTML = weatherJSx;
};

const renderForcastCurrent = (data) => {
  if (!data) return;
  forecastCurrent.innerHTML = "";

  const getData = data.list.filter((item) => item.dt_txt.endsWith("12:00:00"));
  getData.forEach((item) => {
    const forecastJSx = `
    <div>
    <img src="https://openweathermap.org/img/w/${
      item.weather[0].icon
    }.png" alt="forecast icon"/>
    <h3>${getDay(item.dt)}</h3>
    <p>${Math.round(item.main.temp)} °C</p>
    <span>${item.weather[0].main}</span>
    </div>
    `;
    forecastCurrent.innerHTML += forecastJSx;
  });
};

const searchHandler = async () => {
  const cityName = searchInput.value;

  if (!cityName) {
    showModal("Please enter city name");
    return;
  }

  const currentCityName = await getWeatherData("current", cityName);
  renderWeatherCurrent(currentCityName);

  const forecastData = await getWeatherData("forecast", cityName);
  renderForcastCurrent(forecastData);
};

const positionCallback = async (position) => {
  const currentData = await getWeatherData("current", position.coords);
  const forecastData = await getWeatherData("forecast", position.coords);

  renderWeatherCurrent(currentData);
  renderForcastCurrent(forecastData);
};

const errorCallback = (error) => {
  showModal(error.message);
};

const loacationHandler = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(positionCallback, errorCallback);
  } else {
    showModal("Location!!!");
  }
};

const initHandler = async () => {
  const currentCityName = await getWeatherData("current", "mashhad");
  renderWeatherCurrent(currentCityName);

  const forecastData = await getWeatherData("forecast", "mashhad");
  renderForcastCurrent(forecastData);
};

searchButton.addEventListener("click", searchHandler);
getLoacation.addEventListener("click", loacationHandler);
modalButton.addEventListener("click", removeModal);
document.addEventListener("DOMContentLoaded", initHandler);
