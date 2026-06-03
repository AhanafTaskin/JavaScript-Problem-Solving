let string = "aannaabaac";
let storage = {};
for(let i=0; i<string.length; i++){
    if(storage[string[i]] == undefined){
        storage[string[i]] = 1;
    }
    else if(storage[string[i]] >= 1){
        storage[string[i]]++;
    }
}
console.log(storage);
for(let i=0; i<string.length; i++){
    if(storage[string[i]] == 1){
        console.log(string[i]);
        break;
    }
}