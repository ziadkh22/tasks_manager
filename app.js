// Dom Elements

const taskForm = document.getElementById("task-form")
const taskInput = document.getElementById("task-input")
const taskList = document.getElementById("task-list")
const filterAll = document.getElementById("filter-all")
const filterCompleted = document.getElementById("filter-completed")
const filterPending = document.getElementById("filter-pending")

// Local Storage

let tasks = JSON.parse(localStorage.getItem('tasks')) || []

function savetolocalstorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

// Add task

function addtask(description) {

    const task = {
        id: Date.now(),
        description,
        completed: false
    }
    tasks.push(task)
    savetolocalstorage()
    renderTasks()

}

// Delete task

function deletetask(taskid) {

    tasks = tasks.filter(task => task.id !== taskid)
    savetolocalstorage()
    renderTasks()

}
// Toggle task completion

function toggle(taskid) {
    const task = tasks.find(task => task.id === taskid)
    task.completed = !task.completed
    savetolocalstorage()
    renderTasks()

}

// render tasks

function renderTasks(filter = "all") {

    taskList.innerHTML = "";

    const filtertasks = tasks.filter(task => {
        if (filter === "completed") return task.completed
        if (filter === "pending") return !task.completed
        return true;

    })

    filtertasks.forEach(task => {
        const taskelement = document.createElement("div")
        taskelement.classList.add("task")

        if (task.completed) taskelement.classList.add("completed");

        taskelement.innerHTML = `
        <span> ${task.description} </span>
                    <div class="actions">
                <button class="complete-btn" onclick="toggle(${task.id})">
                    Toggle
                </button>

                <button class="delete-btn" onclick="deletetask(${task.id})">
                    Delete
                </button>
            </div>
        
        `
        taskList.appendChild(taskelement);
    });

}

// ضيف التاسك في الصفحة


// Task form event
taskForm.addEventListener('submit', function (event) {
    event.preventDefault() // prevent default auto refresh after each submit
    const taskdescription = taskInput.value.trim() // trim : remove spaces at the end of the text
    if (taskdescription) {
        addtask(taskdescription)
        taskInput.value = ""
    }
})
// filters
filterAll.addEventListener("click", () => renderTasks("all"))
filterCompleted.addEventListener("click", () => renderTasks("completed"))
filterPending.addEventListener("click", () => renderTasks("pending"))

renderTasks()

