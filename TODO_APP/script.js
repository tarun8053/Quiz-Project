console.log("Radhe Kirshna")
let todo = ["todo1","todo2","todo3"];
let progress = ["progress1","progress2","progress3"];
let done = ["done1","done2","done3"];

const todoCol = document.getElementById("todo");
const progressCol = document.getElementById("progress");
const doneCol = document.getElementById("done");

function renderTodo(){
 
  todoCol.innerHTML = "<h1>Todo</h1>";

    todo.forEach((item,index)=>{
        todoCol.innerHTML += `
            <div class="task">
                <p>${item}</p>
                <button onclick="shiftToright('todo', ${index})">&rarr;</button>
            </div>
        `;
    });
}

function renderprogress(){
    progressCol.innerHTML = "<h1>Progress</h1>";
    progress.forEach((item,index)=>{
    
    progressCol.innerHTML += `
        <div class="task">
            <p>${item}</p>
            <button onclick="shiftToright('progress', ${index})">&rarr;</button>
            <button onclick="shiftToLeft('progress', ${index})">&larr;</button>
        </div>
    `;
})
}

function renderDone(){
    doneCol.innerHTML = "<h1>Done</h1>";
    done.forEach((item,index)=>{

    doneCol.innerHTML += `
        <div class="task">
            <p>${item}</p>
            <button onclick="shiftToLeft('done', ${index})">&larr;</button>
        </div>
    `;
})
}
function shiftToright(colName,index){
    if(colName == "todo"){
        let popElement = todo[index];
        todo = todo.filter((item,i)=> i !== index);
        console.log("Moved:",popElement);
        renderTodo();
        progress.push(popElement);
        renderprogress();

    }else if(colName == "progress"){
        let popElement = progress[index];
        progress = progress.filter((item,i)=> i !== index);
        console.log("Moved:",popElement);
        renderprogress();
        done.push(popElement);
        renderDone();
    }
    
}
function shiftToLeft(colName,index){
    if(colName == "progress"){
        let popElement = progress[index];
        progress = progress.filter((item,i)=> i !== index);
        console.log("Moved:",popElement);
        renderprogress();
        todo.push(popElement);
        renderTodo();

    }else if(colName == "done"){
        let popElement = done[index];
        done = done.filter((item,i)=> i !== index);
        console.log("Moved:",popElement);
        renderDone();
        progress.push(popElement);
        renderprogress();
    }
    
}
renderTodo();
renderprogress();
renderDone();