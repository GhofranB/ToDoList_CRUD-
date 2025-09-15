let NewTaskName = document.querySelector("input")
let form = document.querySelector("form")
let tasksSection = document.querySelector("tbody");
// Get tasks from localStorage OR create empty array
let MyTasks = JSON.parse(localStorage.getItem("task")) || [];


readTasks(MyTasks);

//---------------------------
/* Read */
//Show Tasks Function
function readTasks(taskArray) {

    tasksSection.innerHTML = "";
    taskArray.forEach(task => {
        tasksSection.innerHTML += `
        <tr>
            <td>${task.id}</td>
            <td>${task.title} 
                    <div class="update" id="upd${task.id}">
                        <input type="text" placeholder="new name" id="newName${task.id}" value=${task.title}>
                        <button id="saveName${task.id}" onclick= updateName(${task.id})> save</button>
                    </div>
            </td>
            <td>${task.status}</td>
            <td class="action">
                <button onclick= showInputNewName(${task.id})>Update Name</button>
                <button onclick= updateStatus(${task.id})>Update Status</button>
                <i class="fa fa-trash-o trash" style="font-size:18px" onclick=deletTask(${task.id})></i>
            </td>
        </tr>    
    `
    });
localStorage.setItem("task", JSON.stringify(taskArray));

}
//---------------------------
/* Creat */
//create New Task and add it to the Task array
form.addEventListener("submit", (event) => {
    event.preventDefault();
    //generate new id for the new task
    let id = (MyTasks[MyTasks.length - 1]?.id) ? MyTasks[MyTasks.length - 1].id + 1 : 1;
    let newTask = {
        id: id,
        title: NewTaskName.value,
        status: "Wait",
    }
    MyTasks.push(newTask);
    readTasks(MyTasks);
    localStorage.setItem("task", JSON.stringify(MyTasks));
    // reset input
    NewTaskName.value = "";
})
//---------------------------
/*Update */
//update Status (Wait=> doing =>done)
function updateStatus(id) {
    MyTasks = MyTasks.map(task => {
        if (task.id == id) {
            task.status = (task.status === "Wait") ? "doing" : "done"
        }
        return task
    })
    readTasks(MyTasks);
}
//update task name 
function updateName(id) {
    const newName = document.querySelector(`#newName${id}`)
    MyTasks = MyTasks.map(task=>{
        if(id==task.id){
            task.title= newName.value;
        }
        return task
    })
    readTasks(MyTasks);
}

function showInputNewName(id) {
    const update = document.querySelector(`#upd${id}`)
    update.style.display = "block"
}
//---------------------------
/*Delete */
function deletTask(id){
    MyTasks = MyTasks.filter(task => task.id !== id)
    readTasks(MyTasks);
}
