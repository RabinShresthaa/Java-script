const todolist=JSON.parse(localStorage.getItem('task'));

    function savetols(){
        localStorage.setItem('task',JSON.stringify(todolist));
    }

const add=document.querySelector('.button');
add.addEventListener('click',()=>{
    addtolist();
});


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
    savetols()
    
}
 
render();

function render(){
    let result='';

    todolist.forEach((todo,i)=>{

        const task=todo.task;
        const date=todo.date;

        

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

