const formEl = document.querySelector(".form")
const inputEl = document.querySelector(".input")
const ulEl = document.querySelector(".list")
let list = JSON.parse(localStorage.getItem("list")) //convert string to array using this
list.forEach(task=>{
    toDoList(task)
})
formEl.addEventListener("submit", (e) => {
    e.preventDefault()
    toDoList()
    console.log(inputEl.value);


})
function toDoList(task) {
    let newTask = inputEl.value;
    if(task){
        newTask = task.name
    }
    const liEl = document.createElement("li");
    liEl.innerHTML = newTask;
    ulEl.appendChild(liEl)
    inputEl.value = "";
    const checkBtn = document.createElement("div")
    checkBtn.innerHTML = `
    <i class="fa-solid fa-square-check">
    `
    liEl.appendChild(checkBtn)

    const trashBtn = document.createElement("div")
    trashBtn.innerHTML = `
    <i class="fa-solid fa-trash">
    `
    liEl.appendChild(trashBtn)

    checkBtn.addEventListener("click", () => {
        liEl.classList.toggle("checked");
         Local_storage()
    })
   trashBtn.addEventListener("click",()=>{
    liEl.remove();
     Local_storage()
   })
   Local_storage()
}

function Local_storage() {
    const liEls = document.querySelectorAll("li")
    list = []
    liEls.forEach(liEls=>{
        list.push({
            name : liEls.innerText,
            checked : liEls.classList.
            contains("checked")
        })
    localStorage.setItem("list",JSON.stringify(list))
        
    })
}

