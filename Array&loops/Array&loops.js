const todolist=[{
  name:'makedinner',
duedate:'2022-12-12'
},{
name:'wash clothes',
duedate:'2022-12-11'

}];


function addtodo(){

    const input=document.querySelector('.input');
    const task=input.value;

    const date=document.querySelector('.date');
    const duedate=date.value;

    todolist.push({
      //name,
      //duedate
      name:task,
      duedate:duedate
    });
    console.log(todolist);

    input.value='';
  render();
}

render(); //call

function render(){
let result='';

for(let i=0; i<todolist.length; i++){

    const todo=todolist[i];

    console.log('obj'+typeof todo);
    // console.log(todo);
    //const {name,duedate}=todolist;

    const name=todo.name;

    console.log(`this is `+name);
    const duedate=todo.duedate;

    
    const css=`<p>${name} ${duedate}  <button onclick="
    todolist.splice(${i},1);
    render();
    ">Delete</button></p>`;//generating html
    // console.log(css);

    result =result+css;
    console.log(result);
}
document.querySelector("#display").innerHTML=result;

}






