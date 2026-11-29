const input_task = document.querySelector("#taskInput");
const pri = document.querySelector("#priority");
const input_date = document.querySelector("#dueDate");
const addbtn = document.querySelector("#addBtn");
const searchInput = document.querySelector("#searchTask");
const taskList = document.querySelector("#taskList");

let tasks = [];

// Add Task
addbtn.addEventListener("click", () => {

    if (input_task.value.trim() === "") {
        alert("Please Enter a Task");
        return;
    }

    const newTask = {
        id: Date.now(),          // Unique ID (useful later for delete/edit)
        task: input_task.value,
        priority: pri.value,
        dueDate: input_date.value,
        completed: false
    };

    tasks.push(newTask);

    saveData();
    displayTasks();

    // Clear fields
    input_task.value = "";
    input_date.value = "";
    pri.selectedIndex = 0;
});

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((item) => {

        const html = `
        <div class="task">

            <div class="left">
                <h3>${item.task}</h3>

                <p><strong>Priority:</strong> ${item.priority}</p>

                <p><strong>Due Date:</strong> ${item.dueDate || "No Date"}</p>

                <p><strong>Status:</strong> ${item.completed ? "✅ Completed" : "⏳ Pending"}</p>
            </div>

            <div class="right">

                <button class="complete" data-Id="${item.id}">✔</button>

                <button class="edit">✏</button>

                <button class="delete" data-Id="${item.id}">🗑</button>

            </div>

        </div>
        `;

        taskList.innerHTML += html;
    });

}

// Save Data
function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load Data
function loadData() {

    const storedData = localStorage.getItem("tasks");

    if (storedData) {
        tasks = JSON.parse(storedData);
        displayTasks();
    }

}

loadData();

taskList.addEventListener("click",(event)=>{
   if(event.target.classList.contains("delete")){
    const id = Number(event.target.dataset.id);
    console.log(id)
    tasks=tasks.filter((item)=>item.id !== id);
    saveData();
    displayTasks();
   }
})
taskList.addEventListener("click",(event)=>{
    if(event.target.classList.contains("complete")){
        const id = Number(event.target.dataset.id);
        const task =tasks.find(item=>item.id==id)
        task.completed =! task.completed;
        saveData();
        displayTasks();
    }


})