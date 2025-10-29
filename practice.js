// const hello="hello";
// console.log(hello);
// const print = () => {
//     console.log("this is in function ",hello);
// }
// (()=>{
//     let hello="123";
//     console.log(hello);
// })();


// // print();

// closure
// function makeCounter() {
//     let count = 0;
//     return function hello() {
//         count++;
//         console.log('count', count);

//     }
// }
// // makeCounter()();
// // makeCounter()();
// // makeCounter()();
// const counter = makeCounter();
// counter();
// counter();
// counter();


// higher order function

// function print ()
// {
//     console.log("Hello");
// }
// function execute(action)
// {
//     action();
//     return action();
// }
// const value = execute(print);

const n = [1, 2, 3, 4, 5];
const add = n.map((num)=>(num+num));
const filter = n.filter((num)=>num%2==0);
// console.log(add);
// console.log(filter);
const arr= ["camel","duck","tiger","lion","zebra"];
console.log(arr.slice(1));
console.log(arr.slice(2));
console.log(arr.slice(1,3));
// console.log('arr.splice',arr.splice(1,2,"elephant","mosquito"));
const m = arr.splice(1,0,"elephant","mosquito")
console.log('arr',arr);
console.log('m',m);



