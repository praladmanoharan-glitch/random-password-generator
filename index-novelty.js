const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let passwordLength = 12
let passwordOne = document.getElementById("password-1")
let passwordTwo = document.getElementById("password-2")

function generateCharacter(){
    let indexRandom = Math.floor(Math.random() * characters.length)
    return characters[indexRandom]
}

function generatePasswordOne(){
    let generatedPasswordOne = ""
    for(let i = 0; i < passwordLength; i++){
    generatedPasswordOne += generateCharacter()
    }
    return passwordOne.textContent = generatedPasswordOne
}