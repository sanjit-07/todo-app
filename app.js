let todo = [];
let req= prompt("Please enter your request!");
while(true){
    if(req == "quit"){
        console.log("quitting app!");
        break;
    }
    if(req=="list"){
        console.log("---------------")
        for(let i=0; i<todo.length; i++){
            console.log(i, todo[i]);
        }
        console.log("---------------")
    }
    else if(req=="add"){
        let task = prompt("Please add the task you want to add.");
        todo.push(task);
        console.log("Task added!");
    }
    else if(req=="delete"){
        let idx = Number(prompt("Please enter the index of task you want to delete."));
        if(Number.isInteger(idx) && idx>=0 && idx< todo.length){
            todo.splice(idx,1);
            console.log("Task deleted!");
        }else{
            console.log("Invalid index!");
        }
    }
    else{
        console.log("Please enter a valid task.");
    }
    req= prompt("Please enter you request!");
}