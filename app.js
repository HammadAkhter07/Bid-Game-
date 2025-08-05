let amount = document.getElementById("head")
let message = document.getElementById("para")
let inpAmount = document.getElementById("inpAmount")
let inpNumber = document.getElementById("inpNumber")


function playGame(){
    
    let genBid = generateBid()
    let bidMatch = isBidMatched(genBid, inpNumber.value)
    showMessage(bidMatch , inpAmount.value)
    

}

function generateBid(){
    
    let comBid = Math.ceil(Math.random() *3 )
    return comBid
    
}

function isBidMatched(genBid, userChoice){
    let matched = false
   if(genBid === Number(userChoice)) {
    matched = true
   }
   return matched
}

function showMessage(bidMatch , inpAmount){
    if(bidMatch){
        amount.innerHTML = Number(amount.innerHTML) + Number(inpAmount)
        message.innerHTML = "Congratulations! You won bid, " + inpAmount + " added to your account"
        message.style.color = "#28a745" 
    }else{
        amount.innerHTML = Number(amount.innerHTML) - Number(inpAmount)
        message.innerHTML = "OOPS! You loss bid, " + inpAmount + " deducted from your account"
        message.style.color = "#dc3545"
    }
}