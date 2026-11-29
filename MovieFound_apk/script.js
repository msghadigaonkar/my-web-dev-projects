const api_key = "191e20f5";
const api_url = "https://www.omdbapi.com";
//https://www.omdbapi.com/?apikey=191e20f5&t=Avengers;

const movie_input = document.querySelector("#movieInput");
const search_btn = document.querySelector("#searchBtn");

async function SearchMovie(movie_name) {
    try{
    const response = await fetch(`${api_url}/?apikey=${api_key}&t=${movie_name}`)
    const data = await response.json();
    console.log(data)

    document.querySelector("#rating").innerHTML= data.imdbRating;
    document.querySelector("#year").innerHTML = data.Year;
    document.querySelector("#genre").innerHTML = data.Genre;
    document.querySelector("#runtime").innerHTML = data.Runtime;
    document.querySelector("#language").innerHTML = data.Language;
    document.querySelector("#director").innerHTML = data.Director;
    document.querySelector("#plot").innerHTML = data.Plot;
    document.querySelector("#poster").src=data.Poster;

    }catch(error){
        movie_input.value="";
        alert("Invalid Input")
    }
    
}
search_btn.addEventListener("click",()=>{
    SearchMovie(movie_input.value);
})
movie_input.addEventListener("keypress",(event)=>{
    if(event.key=="Enter"){
        SearchMovie(movie_input.value);
    }
})