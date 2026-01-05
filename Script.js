const apiKey="57cb88616ac04f4d47b0ced864263ee2"; //add your api key here
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".WeatherIcon");

async function CheckWeather(city){
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if(data.weather[0].main == "Clouds"){
        document.querySelector(".icon").src = "images/cloud-with-sun.png";
    }else if(data.weather[0].main == "Clear"){
        document.querySelector(".icon").src = "images/sun.png";
    }else if(data.weather[0].main == "Rain"){
        document.querySelector(".icon").src = "images/rain-cloud_17065443.png";
    }

    document.querySelector(".weather").style.display = "block";
    
}

searchBtn.addEventListener("click", ()=>{
    CheckWeather(searchBox.value);
});


CheckWeather();