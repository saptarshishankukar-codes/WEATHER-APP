async function getWeather() {
    const city = document.getElementById("city").value;
    const resultDiv = document.getElementById("result");

    if (!city) {
        resultDiv.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    const apiKey = "441373713a2ca710b9eaac3a29b950c7";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            resultDiv.innerHTML = "<p>City not found!</p>";
            return;
        }

        const data = await response.json();

        resultDiv.innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <h1>${data.main.temp}°C</h1>
            <p>${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind: ${data.wind.speed} m/s</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = "<p>Error fetching weather data.</p>";
    }
}
