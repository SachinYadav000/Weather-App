const apikey="15af892d01ade5661d6fe1e5a5fb1ed6"
const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="
const searchbox= document.querySelector(".search input")
const searchbtn= document.querySelector(".search button")
const weathericon=document.querySelector(".weather-icon")

searchbox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        searchbtn.click();
    }
});

async function checkweather(city){
    const response =await fetch(apiurl+ city +`&appid=${apikey}`);
    var data=await response.json();

    console.log(data);

    if (data.cod!==200) {
        alert("City not found")
        return
    }

    document.querySelector(".city").innerHTML=data.name
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp) + "°C"
    document.querySelector(".humidity").innerHTML=data.main.humidity + "%"
    document.querySelector(".wind").innerHTML=data.wind.speed + "Km/h"

    if (data.weather[0].main == "Clouds") {
        weathericon.src = "images/clouds.png"
        // document.body.style.background = "gray"
    }
    else if(data.weather[0].main =="Clear"){
        weathericon.src="images/clear.png"
        // document.body.style.background = "rgb(241, 241, 162)"
    }
    else if(data.weather[0].main =="Drizzle"){
        weathericon.src="images/drizzle.png"
    }
    else if(data.weather[0].main =="Mist"){
        weathericon.src="images/mist.png"
    }
    else if(data.weather[0].main =="Rain"){
        weathericon.src="images/rain.png"
        // document.body.style.background = "blue"
    }
    else if(data.weather[0].main =="Snow"){
        weathericon.src="images/snow.png"
    }

    // document.querySelector(".weather").style.display ="block"
}

searchbtn.addEventListener("click",()=>{
    const city =searchbox.value
    if (city=="") {
        alert("Please enter a city name")
        return
    }
    checkweather(city)
})