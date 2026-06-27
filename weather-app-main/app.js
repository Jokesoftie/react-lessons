async function fetchWeatherData() {
  const result = await fetch(
    "https://api.openweathermap.org/data/2.5/weather?q=berlin&appid=3e25e59db41dee7290c7ade0aede0103",
  );

  console.log(result);
}

fetchWeatherData();
