// const prompt = require("prompt-sync")()






// let name = prompt("What is your name:? ")
// let score = prompt("What is your score:? ")

// let cutOffScore = 80


// if(score >= cutOffScore){
//     console.log(`Hi, ${name} you did well, and your score is ${score}`)
//        for(let i = 1; i <= 2; i++){
//       console.log("Nice Job, great!!!")
// }
// }else{
//     console.log(`Hi, ${name} you didn't do well, and your score is ${score}`)
//     for(let i = 1; i <= 2; i++){
//     console.log("Work Hard!!!")
// }

// }

// THE WORK

// const input = document.getElementById("name")
// const score = document.getElementById("score")
// const btn = document.getElementById("submit")
// const result = document.getElementById("result")
// const report = document.getElementById("report")
// const container = document.getElementById("container")
// const cancel = document.getElementById("cancel")

// btn.addEventListener("click", () =>{

// const getNameValue = input.value.trim()
// const getScoreValue = score.value

// let cutOffScore = 80

// if(!getScoreValue || getNameValue === ""){
//     result.textContent= "no"
//     result.classList.add("error")
//     report.textContent= "Please Fill The Fields"
//     report.classList.add("error")

// }

// else if(getScoreValue >= cutOffScore){
//     result.textContent=`Hi, ${getNameValue} you did well, and your score is ${getScoreValue}`
//     result.classList.add("accept")
//     report.classList.add("accept")
//         for(let i = 1; i <= 3; i++){
//             report.textContent= (i)
//         report.textContent=`${getNameValue}, nice work, keep it up.`
//     }
// }else{
//     result.textContent=`Hi, ${getNameValue} you didn't do well, and your score is ${getScoreValue}`
//     result.classList.add("accept")
//     report.classList.add("accept")
//     for(let i = 1; i <= 3; i++){
//         report.textContent= (i)
//         report.textContent=`${getNameValue}, work harder.`
//     }
// }

// })


// cancel.addEventListener("click", ()=>{
//       if(input.value || !score.value !== ""){
//         input.value= ""
//         score.value= ""
//         report.textContent= ""
//         result.textContent= ""
//         report.classList.remove("accept")
//         result.classList.remove("accept")
//         report.classList.remove("error")
//         result.classList.remove("error")
//     }
// })

// input.addEventListener("focus", ()=>{
//     if(input.value || !score.value !== ""){
//         input.value= ""
//         score.value= ""
//         report.textContent= ""
//         result.textContent= ""
//         report.classList.remove("accept")
//         result.classList.remove("accept")
//         report.classList.remove("error")
//         result.classList.remove("error")
//     }
// })


// let name = []

// name.push("Enoch", "Okey")

// for(let i = 0; i < name.length; i++){
//     console.log(name[i])
// }
