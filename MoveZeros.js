let array = [0, 10, 20, 30, 0, 40, 50, 0, 60, 0];
let k = 0;
for(let i=0; i<array.length; i++){
    if(array[i] !== 0){
        array[k] = array[i];
        k++;
    }
}
for(let i=k; i<array.length; i++){
    array[i] = 0;
}
console.log(array);