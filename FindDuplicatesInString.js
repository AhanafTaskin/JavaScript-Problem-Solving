let string = "aabbccdeefgghij";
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
    if(storage[string[i]] >= 2){
        console.log(string[i]);
        storage[string[i]] = -Infinity;
    }
}
