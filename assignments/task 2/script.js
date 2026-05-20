//buttons
document.getElementById('addButton').addEventListener('click', function(){
    const input=document.getElementById('itemInput') 
})
//dynamic task list
let taskInput=document.querySelector("#taskInput")
let addBtn=document.querySelector("#addBtn")
let items=document.querySelector("#items")
addBtn.addEventListener("click", fuction(){
    let li = document.createElement('li')
    li.textContent=taskInput.value
    taskList.appendChild(li)
    taskInput.value=""
})
