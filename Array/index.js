const arr = [43,543,52,"Ankur",true];
// console.log(arr.length);
// console.log(arr[1]);
// console.log(arr.at(-2));


// const newArr = arr;                       // It clone only referance of the array 
const newArr = structuredClone(arr);        // It create the clone for the array 
// console.log(newArr == arr);


// const fruits = ["Apple","fjadskf","kakjfkjsd","hello"];
// const removed = fruits.splice(2,3);             // it remove the value from index to the nest index 
// console.log(fruits);
// console.log(removed);


let color = ["red","yellow","Tomato","Green","ASDF"]
// color.splice(1,0,"mlue","hello world");             // Starts from index 1  , 0 means remove nothing and insert the mlue and the hello world 

//color.splice(2,1,"Brown","Black");         // it start form index 2 and remove 1 element and and add the brown 

// color.splice(3);         // It remove all the element from the index 3 to the last 

color.splice(0,0,"Hello");
console.log(color);

