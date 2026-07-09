// this is the wideley used object creation method 
// let obj = {
//   name : "Ankur",
//   age : 20,
//   "Class" : "12A",
//   address : "Noida sector 61"
// }

// console.log(obj);

// this is the second method which is used to create object 
// const  f = new Object();
// f.name = "ankur";
// console.log(f);


// The Object.assign() static method copies all enumerable own properties from one or more source objects to a target object. It returns the modified target object.
//It update the souorce also explain me 
//  Its job is to copy properties from one or more source objects into a target object
// Syntax
// Object.assign(target, source1, source2, source3...)
// target → Object where data will be copied.
// source → Object(s) whose properties will be copied.
//The source value overwrites the target value.        if same key exists 

const target = {name:"Ankur",b:2};
const source = {age:3,e:4};

const returnTarget = Object.assign(target,source);

console.log(target);
console.log(source);
console.log(returnTarget);
console.log(target === returnTarget);