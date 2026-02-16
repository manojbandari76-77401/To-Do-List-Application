const inputdl = document.querySelector(".textarea");
const buttondl = document.querySelector(".buttoninput");
const listdl = document.querySelector(".todolist");

buttondl.addEventListener("click", clickButton);
listdl.addEventListener("click", okdel);

function clickButton(e){
    e.preventDefault();
    addTodo();  //call stack 
}

function addTodo(){
    if (inputdl.value === "") return;

    const todo = {
        text: inputdl.value,
        id: Date.now()
    };
    createTodoElement(todo);
    //saveTodoList(todo);     //REMOVE THIS LINE

    inputdl.value = ''; // RESET THE TEXT AREA AFTER ADDING THE TASK
}


function createTodoElement(todo){
    const itemall = document.createElement("div");
    itemall.classList.add('itemall');
    itemall.setAttribute('date-id', todo.id);

    const item = document.createElement('p');
    item.classList.add('item');
    item.innerText = todo.text;
    itemall.appendChild(item);

    const checkbutton = document.createElement("button");
    checkbutton.innerHTML = '<i class="fa-solid fa-check"></i>';
    checkbutton.classList.add('check-button');
    itemall.appendChild(checkbutton)

    const trashbutton = document.createElement("button");
    trashbutton.innerHTML = '<i class="fa-solid fa-trash"></i>';
    trashbutton.classList.add('trash-button');
    itemall.appendChild(trashbutton)

    listdl.appendChild(itemall)

}

function okdel(e){
    const item = e.target;

    if (item.classList[0] === "check-button"){
        const todolist =item.parentElement;
        todolist.classList.toggle('checklist');
    }

    if (item.classList[0] === 'trash-button'){
        const todolist= item.parentElement;
        const todoId = todolist.getAttribute('date-id');
        todolist.remove()
        removeTodoFromStorage(todoId)
    }
}

