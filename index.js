const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordLength = 12
let passwordOne = document.getElementById("password-1")
let passwordTwo = document.getElementById("password-2")
let hasPassword = false


function generateCharacters(){
let randomCharacters = Math.floor(Math.random()*characters.length)
return characters[randomCharacters]
}

function generatePasswordOne(){
    let password = ""
    for(let i = 0; i < passwordLength; i ++ ){
    password += generateCharacters()    
}
    return passwordOne.textContent = password   
}

function generatePasswordTwo(){
    let password = ""
    for(let i = 0; i < passwordLength; i ++ ){
    password += generateCharacters()    
}
    return passwordTwo.textContent = password   
}

function generatePassword(){
    generatePasswordOne()
    generatePasswordTwo()
}

