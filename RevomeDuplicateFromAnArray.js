let array = [1, 2, 2, 3, 4, 4, 5];
let k =0;
let newArray = [];
for(let i=0; i<array.length; i++){
    if(i == 0){
        array[k] = array[i];
        k++;
    }
    else if(array[i+1] !== array[i]){
        array[k] = array[i];
        k++;
    }
}
for(let i=0; i<k; i++){
    newArray.push(array[i]);
}
console.log(newArray);