let string = "mohammedahanaftaskin";
let storage = {};
let max = -Infinity;
let character;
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
    if(storage[string[i]] > max){
        max = storage[string[i]];
        character = string[i];
    }
}
console.log(character);