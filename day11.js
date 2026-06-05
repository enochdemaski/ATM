const prompt = require("prompt-sync")()

function atmWithdraw (){
    let defaultAmount = 1000
// PROBLEM: Create An ATM Withdrawal Process

// step 1: get user name (always)
let userName = prompt("Please Enter Your Name: ")

// step 2: get user balance via input
let balance = prompt("Balance: ")

// step 3: get amount to withdraw from use
let withdrawAmount = prompt("How Much To Withdraw: ")

// step 4: minus withdrawal from balance
let remainingBalance = balance - withdrawAmount

// step 5: check if withdrawal is LESS THAN balance, if yes print SUCCESSFUL
if(withdrawAmount < balance){
    return (`${userName}, your transaction is SUCCESSFUL. And you have ${remainingBalance} naira left. `)
}
// step 6: Else print INSUFFICIENT BALANCE
else{
    return ("INSUFFICIENT BALANCE")
}

}

let result = atmWithdraw()
console.log(result)
