let string1 ="aab";
let string2 = "aaa";
let storage1 = {};
let storage2 = {};
let anagram = true;
if(string1.length !== string2.length){
    anagram = false;
}
else{
for(let i=0; i<string1.length; i++){
    if(storage1[string1[i]] == undefined){
        storage1[string1[i]] = 1;
    }
    else if(storage1[string1[i]] >= 1){
        storage1[string1[i]]++;
    }
}
console.log(storage1);
for (let i=0; i<string2.length; i++){
    if(storage2[string2[i]] == undefined){
        storage2[string2[i]] = 1;
    }
    else if(storage2[string2[i]] >= 1){
        storage2[string2[i]]++;
    }
}
console.log(storage2);
for(let i=0; i<string1.length; i++){
    if(storage1[string1[i]] !== storage2[string1[i]]){
        anagram = false;
        break;
    }
}
};
if(anagram == true){
    console.log("anagram");
}
else{
    console.log("not anagram");
}