const apikey="cdd3e7501e9d0e642a45cd05a2537081";
const apiurl="https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const input=document.querySelector(".search input")
const weatherimg=document.querySelector(".weather-icon")
const btn=document.querySelector(".search button")

async function checkweather(city) {
    
    const response=await fetch( apiurl + city + `&appid=${apikey}`)   
    if(response.status==404){
        document.querySelector(".error").style.display="block"
        document.querySelector(".weather").style.display="none"
    }
    else{
    let data=await response.json()
    
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp) +"°c";
    document.querySelector(".humidity") .innerHTML=data.main.humidity+'%';
    document.querySelector(".wind").innerHTML=data.wind.speed+' km/h';
    console.log(data)
    
    if(data.weather[0].main == "Clouds")
    {
        weatherimg.src="images/clouds.png";
    }
    else if(data.weather[0].main=="Clear")
    {
        weatherimg.src="images/clear.png"
    }
    else if(data.weather[0].main=="Drizzle")
    {
        weatherimg.src="images/drizzle.png"
    }
    else if(data.weather[0].main=="Mist")
    {
        weatherweatherimg.src="images/mist.png"
    }
     else if(data.weather[0].main=="Rain")
    {
        weatherimg.src="images/rain.png"
    }

     else if(data.weather[0].main=="Snow")
    {
        weatherimg.src="images/snow.png"
    }   
   
    document.querySelector(".weather").style.display="block"
    document.querySelector(".error").style.display="none"
   }
    

}
btn.addEventListener("click",()=>{
   checkweather(input.value) 
})
