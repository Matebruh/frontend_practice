let tasks = []
let visible_tasks = []

let selected_type = document.getElementById("tryb")
let input_task = document.getElementById("input_task")
let btn_add_task = document.getElementById("add_task")

let error_msg = document.getElementById("error_msg")
let task_list = document.getElementById("task_list")

let tasks_sum = document.getElementById("tasks_sum")
let filter = document.getElementById("filter")
let tryb = document.getElementById("tryb")
let search = document.getElementById("search")

let overlay = document.querySelector(".overlay")
let edit_box = document.querySelector(".edit_box")
let input_task_edit = document.getElementById("input_task_edit")
let tryb_edit = document.getElementById("tryb_edit")
let submit_edit = document.getElementById("submit_edit")
let cancel_edit = document.getElementById("cancel_edit")

const add_tasks = () => {
    error_msg.innerHTML = ""
    let result_validation = validation()

    if(result_validation.length > 0) {
        render_errors(result_validation)
        return
    }

    let task = input_task.value
    let selected_type_value = selected_type.value

    let new_task = {
        id: Math.floor(Math.random()*10000),
        type: selected_type_value,
        description: task,
        isCompleted: false,
        date: Temporal.Now.plainDateISO().toString()
    }
    //console.log(new_task,"Lista")
    tasks.push(new_task)
    visible_tasks = [...tasks]

    render_tasks()

    reset_inputs()
    all_tasks_sum()    
}

const filter_tasks = () => {
    if (filter.value == "none") {
        visible_tasks = [...tasks]
        render_tasks()
        all_tasks_sum()
        return
    }

    let filter_type = filter.value
    let avaible_task_types = tasks.filter(item => item.type == filter_type)

    visible_tasks = [...avaible_task_types]

    render_tasks()
    all_tasks_sum()
}

filter.addEventListener("change", ()=>filter_tasks(tasks))

const search_tasks = () => {
    let user_search = search.value.toLowerCase()
    
    let searched_task = visible_tasks.filter(item => item.description.toLowerCase().includes(user_search))
    
    visible_tasks = [...searched_task]
    render_tasks()
    all_tasks_sum()
}

search.addEventListener("input", search_tasks)

const validation = () => {
    const errors = []

    if(selected_type.value == "none") {
        errors.push("kategoria nie została dodana")
    }
    if (input_task.value == ""){
        errors.push("nie podano zadania")
    }

    return errors
}

const render_errors = (error_items) => {
    error_msg.innerHTML = error_items.map(item => `
        <div class="error_item">
            <span>${item}</span>
        </div>`).join("")
}

const reset_inputs = () => {
    selected_type.value = "none"
    input_task.value = "";
}

const render_tasks = () => {
    task_list.innerHTML = ""
    visible_tasks.forEach((task, index) => {
        task_list.innerHTML += `
        <div class="task">
            <h2>${index+1}</h2>
            <h3>${task.type}</h3>
            <h3>${task.description}</h3>
            <button class="edit_btn" onclick="open_edit_modal(${task.id})">edit</button>
            <button class="delete_btn" onclick="delete_task(${task.id})">delete</button
        </div>`
    });
}

//del later
render_tasks(tasks)


const all_tasks_sum = () => {
    tasks_sum.innerHTML = `
        <span>Task sum: ${visible_tasks.length}</span>
        `
}

let edit_task_id

const toggle_edit_modal = () => {
    overlay.classList.toggle("overlay_active")
    edit_box.classList.toggle("edit_box_active")
}

const open_edit_modal = (id) => {
    let selected_task_edit = tasks.find(item => item.id == id)
    toggle_edit_modal()
    
    tryb_edit.value = selected_task_edit.type
    input_task_edit.value = selected_task_edit.description

    edit_task_id = id
}

cancel_edit.addEventListener('click', toggle_edit_modal)

const edit_task = () => {
    let selected_task = tasks.map(item => {
        if (item.id == edit_task_id) {
            return {
                ...item,
                description: input_task_edit.value,
                type: tryb_edit.value
            }
        }
        else {
            return item
        }
    })

    visible_tasks = [...selected_task]
    tasks = [...selected_task]



    render_tasks()
    all_tasks_sum()

    toggle_edit_modal()
}

submit_edit.addEventListener('click', edit_task)

const delete_task = (id) => {
    let done_task = tasks.filter(item => item.id != id)
    tasks = done_task
    visible_tasks = done_task

    all_tasks_sum()
    render_tasks()
}

btn_add_task.addEventListener("click", add_tasks)