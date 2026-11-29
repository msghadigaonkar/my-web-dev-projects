const api_url = "https://api.weatherapi.com/v1/current.json";
const api_key = "e5e13c7711cc4683b06145414251109";

const input_box = document.querySelector("#city");
const search_btn = document.querySelector("#searchBtn");
const weather_img = document.querySelector("#weatherIcon");




async function weather_report(city_name) {
    try {
        const response = await fetch(`${api_url}?key=${api_key}&q=${city_name}`)
        const data = await response.json();
        console.log(data)

        document.querySelector("#cityName").innerHTML = data.location.name;
        document.querySelector("#temp").innerHTML = data.current.temp_c + "° C";
        document.querySelector("#condition").innerHTML = data.current.condition.text;
        document.querySelector("#wind").innerHTML = data.current.wind_kph +" kph";
        document.querySelector("#humidity").innerHTML = data.current.humidity +" %";
        document.querySelector("#weatherIcon").src= "https:"+data.current.condition.icon;
    }catch(error){
        input_box.value=""
        alert('Invalid input');
        
    }
    

    }


search_btn.addEventListener("click", () => {
    weather_report(input_box.value);
})

input_box.addEventListener("keypress", (event) => {
    if (event.key == "Enter") {
        weather_report(input_box.value);
    }
})
