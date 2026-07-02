const date1 = new Date();
const date2 = new Date("2028-07-14T00:00:00");

const date3 =date2 - date1;

const days = Math.floor(date3/(1000*60*60*24));
console.log(days);
const hours = Math.floor((date3 / (1000*60*60)) % 24);
console.log(hours);
const minutes = Math.floor((date3 / (1000*60)) % 60);
console.log(minutes);
const seconds = Math.floor((date3 / (1000)) % 60);
console.log(seconds);
console.log(date3);

console.log(`Olympic countdown Days:${days} Hours:${hours} Minutes:${minutes} Second:${seconds}`);


// const date = new Date();
// const date1 = new Date("1970-01-01T00:00:00");
// const diffDate = date - date1;
// console.log(diffDate);
// console.log(date);
// console.log(date.getTime());