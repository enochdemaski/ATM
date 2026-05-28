const prompt = require("prompt-sync")()

const name =[]

for(let i = 0; i < 5; i++){
    let newName = prompt("Enter new name: ")

    name.push(newName)
}

for(let i = 0; i < name.length; i++){
    console.log(i + '.' + name[i])
}

let index = prompt("Enter Name Index No: ")
index = Number(index)

let newName = prompt("Enter new name: ")

name[index] = newName

for(let i = 0; i < name.length; i++){
    console.log(i + '.' + name[i])
}

let lastItem = prompt("Remove last item: yes/no: ")
name.pop()

if(lastItem.toLowerCase() === "yes"){
    console.log("Updated Version")
    for(let i = 0; i < name.length; i++){
    console.log(i + '.' + name[i])
}
}else{
    console.log("Unchanged")
}






