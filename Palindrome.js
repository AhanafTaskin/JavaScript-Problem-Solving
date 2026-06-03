let string = "hellolleh";
let palindrome = true;
for(let i=0; i<(string.length-1)/2; i++){
    if(string[i] !== string[string.length-1-i]){
        palindrome = false;
        break;
    }
}
console.log(palindrome);