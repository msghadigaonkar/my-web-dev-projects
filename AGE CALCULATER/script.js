console.log("welcome to js");


const btnEl = document.getElementById("btn")
const bdate = document.getElementById("bdate")
const resultEl =document.getElementById("result")

btnEl.addEventListener("click", () => {
    const bdate_Val = bdate.value;
    if (bdate_Val === "") {
        alert("Please enter valid Date !...")
    } else {
        const age = getAge(bdate_Val)
        resultEl.innerText = `Your age is ${age} ${age > 1 ? "years" : "year"} old` ;
        
    }

})


function getAge(bdate_Val) {
    const currentDate = new Date();
    const birthDate = new Date(bdate_Val);
    let age = currentDate.getFullYear() - birthDate.getFullYear();
    let Month = currentDate.getMonth() - birthDate.getMonth();
   if( Month < 0 || ( Month === 0 && currentDate.getDate() < birthDate.getDate())
){
    age-- ;
}
  return age
}