console.log('Hey');


const api_key = "e5e13c7711cc4683b06145414251109"
const api_url = "https://api.weatherapi.com/v1/current.json"
const input_box = document.querySelector(".search input")
const search_btn = document.querySelector(".search button")
const weatherIcon = document.querySelector(".weather-icon")
async function check_weather(city_name) {
    try {
        const response = await fetch(`${api_url}?key=${api_key}&q=${city_name}`)  //city name thourgh parameter
        const data = await response.json()
        console.log(data);
        document.querySelector(".city").innerHTML = data.location.name;
        document.querySelector(".temp").innerHTML = Math.round(data.current.temp_c) + "° C"
        document.querySelector(".humidity").innerHTML = data.current.humidity + "%"
        document.querySelector(".wind").innerHTML = data.current.wind_kph + "Kph"
        console.log(data.current.condition.text);

        if (
            data.current.condition.text === "Mist" ||
            data.current.condition.text === "Fog" ||
            data.current.condition.text === "Haze"
        ) {
            weatherIcon.src = "./Images/images/mist.png"
        }

        else if (
            data.current.condition.text === "Moderate rain" ||
            data.current.condition.text === "Light rain" ||
            data.current.condition.text === "Heavy rain" ||
            data.current.condition.text === "Moderate or heavy rain shower"
        ) {
            weatherIcon.src = "./Images/images/rain.png"
        }
        else if (
            data.current.condition.text === "Sunny" ||
            data.current.condition.text === "Clear"

        ) {
            weatherIcon.src = "./Images/images/clear.png"
        }
        else if (
            data.current.condition.text === "Cloudy" ||
            data.current.condition.text === "Overcast"

        ) {
            weatherIcon.src = "./Images/images/clouds.png"
        }

        document.querySelector(".weather").style.display = "block";

    } catch (error) {
        input_box.value=" "
        alert("Invalid")


    }

}
search_btn.addEventListener("click", () => {
    check_weather(input_box.value)           //this the value of city_name thourgh parameter

})

input_box.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        check_weather(input_box.value)
    }
})
