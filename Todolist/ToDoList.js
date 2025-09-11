const todolist=[{
    task:'make dinner',
    date:'2022-12-22'
},{
    task:'wash clothes',
    date:'2025-2-7'
}];




function addtolist(){
    const task=document.querySelector('.input');
    const task_2=task.value;

    const date=document.querySelector('.date');
    const date_2=date.value;

    todolist.push({
        task:task_2,
        date:date_2
    });

    task.value='';
    date.value='';
    render();
}
 
render();

function render(){
    let result='';
    for(let i=0; i<todolist.length; i++){
        const todo=todolist[i];

        const task=todo.task;
        const date=todo.date;

        localStorage.setItem("date",`${date}`);
        localStorage.setItem("task",`${task}`);

        const html=`<div>${task} </div>
                    <div> ${date}</div>
                    <button class="delete" onclick="todolist.splice(${i},1); render();">Delete</button>
                   
        `;
        result=result+html;
    }
    document.querySelector('.display').innerHTML=result;
}

