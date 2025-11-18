async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "bdd4a198a737a03e9d5d02eac818f5a7";

    if (city === "") {
        document.getElementById("result").innerHTML = "Please enter a city!";
        return;
    }

    const url  = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();
    console.log(data)

    if (data.cod === "404") {
        document.getElementById("result").innerHTML = "City not found!";
        return;
    }

    document.getElementById("result").innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>`;
}

