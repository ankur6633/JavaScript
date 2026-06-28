Let special = "Hello"

console.log(special[4]);     // It shows the character at the 4th index 
console.log(special.charAt(2));   // same show the index of the char 

console.log(special.lenght)   // NO need to add the () becaue lenght is not a function it is a property

console.log(special.toUpperCase());
console.log(specail.toLowerCase());

1. slice()
Purpose: Returns a part of a string or array without changing the original.
string.slice(start, end)

let name = "JavaScript";

console.log(name.slice(4));    //Script    print start to end 


Example 3 (Negative Index)  count starts from 1 from end;  //Negative means counting from the end.
console.log(name.slice(-6));   //Script
               Notice
slice() NEVER changes original string.

                 slice() vs substring()
slice()            	                 substring()
Supports negative index ✅	         Doesn't support ❌
More commonly used	                  Less used

