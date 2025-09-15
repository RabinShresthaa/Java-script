const todolist=[{
    task:'make dinner',
    date:'2022-12-22'
},{
    task:'wash clothes',
    date:'2025-2-7'
}];

const add=document.querySelector('.button');
add.addEventListener('click',()=>{
    addtolist();
})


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

    todolist.forEach((todo,i)=>{

        const task=todo.task;
        const date=todo.date;

        localStorage.setItem("date",`${date}`);
        localStorage.setItem("task",`${task}`);

        const html=`<div>${task} </div>
                    <div> ${date}</div>
                    <button class="delete">Delete</button>
                   
        `;
        result=result+html;
    });
    document.querySelector('.display').innerHTML=result;

    document.querySelectorAll('.delete').forEach((dele,index)=>{
        console.log(dele);
        dele.addEventListener('click',()=>{
            todolist.splice(index,1);
            render();
        });
    });

}

