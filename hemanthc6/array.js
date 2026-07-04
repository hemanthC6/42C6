let arr=[10,"hemanth",true,58,43,22];
console.log(arr);
for(let x of arr){
    console.log(x);
}


console.log("====Object====")
let obj={
    "key":"value",
    "name":"hemanth",
    "age":21,
    "city":"tanuku",
}
for(let x  in obj) {
    console.log(x);
    console.log(x+":"+obj[x]);
}