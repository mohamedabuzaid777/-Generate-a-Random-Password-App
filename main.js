const passwordbox = document.querySelector("#password");
const upercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
const lowercase ="abcdefghijklmnopqrstuvwxyz";
const symbol = "! @ # $ % ^ & * ( ) _ + - = { } [ ] | : ;  ' < > , . ? "
const number = "1234567890"
const length=10;
const allchar = upercase+lowercase+number+symbol
function ctreatePassword(){
    password="";
    password+=upercase[Math.floor(Math.random()*upercase.length)]
    password+=lowercase[Math.floor(Math.random()*lowercase.length)]
    password+=number[Math.floor(Math.random()*number.length)]
    password+=symbol[Math.floor(Math.random()*symbol.length)]
  while(length > password.length){
     password+=allchar[Math.floor(Math.random()*allchar.length)]
  }
  passwordbox.value=password
}

function copy(){
    navigator.clipboard.writeText(passwordbox.value)
}

