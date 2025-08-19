// let age=25;
// let check=(age >= 18) ? 'you can vote ' : 'you cannot vote';
// console.log(check);


// Uniary operators

// let a=5;
// console.log(++a); // 6
// console.log(a++); // 6 
// console.log(a); // 7
// aise hi a--; ke liye bhi hoga


// Assignment operators

// let a=10;
// // a=a+10;
// a+=10;
// console.log(a);



// Comparison Operators


// let a=10;
// let b=5;
// console.log('5' == 5); // true 
// console.log('5' === 5); // false
// console.log('5' === '5'); // true



// Ternary Operators

// let age=90;
// let result = (age< 70 && age>10) ? 'Hello world' : 'Mohd Saif';
// console.log(result);
// Logical Operator

//        AND       

// let name = 'Mohd Saif';
// let rollNo = 82;

// function s(){
//     let result = (name == 'Mohd Saif' && rollNo ==82) ? 'Mohd Saif' : 'Not found';
//     console.log(result);
// }
// s();

//     logical operators with falsy & truthy 
//     Falsy -> NULL NaN undefined ' ' etc these are the falsy values 
//     Truthy -> Everything except falsy are truthy values

// console.log(false || 'saif');

// console.log(false || true || false || true || false); // true due to short circuting  ( matlab agar condition pahle hi true ho gai to aage check karne ki jaroorat nahi hai ) 





   //  .................var..................
   
//    {
//     var a=5; // accessable becaue it is inside only in a block not in a function
// }
// console.log(a); // 5

// function age(){
//     var b=22; // outside of function is not accessable because var is a function scope keyword used to declare JS variable
// }
// console.log(b); // error 


//  .................let..................

// {
//     let a=8; // not accessable because it is inside a block
// }
// console.log(a);

// function saif(){
//     let b=8; // it is also not accessable because also a function have its block , it will be accessable only in a block if declared inside a block
// }
// console.log(b);


//  .................const..................

// also the const is like as the let but there is a little difference between them that let can re assigned but const cannnot re assigned 


// Some examples 


// var a=5;
// var a=9;  // possible 
// a=8;     //  possible
// console.log(a);

// let x=9;
// let x=7; // not possible 
// x=3;     // possible
// console.log(x);

// const b=9;
// const b=5; // not possible
// b=7;     //  not possible
// console.log(b);

//      Bitwise Operator


// console.log(2 & 5);
// console.log(2 | 5);
// console.log(~(2));


// Right shift -->      a>>b;  =  a/2^b;

// console.log(20>>3); // 2 
// console.log(-25>>2); // -7 

// NOTE -> a>>b;   a/2^b;  aur agar a ki value -ve hai to coscient ko bhi -ve hi aayega , aur agar  a/2^b; karne per reminder bachta hai to coscient ko +1 karke likhenge , agar reminder nahi bachta to coscient ko aise hi -ve value mai likhenge without add +1;  aur decimal ke baad ki value print nahi hogi 



// Left shift -->       a<<b;   = a * 2^b; 

// console.log(10 << 3); // 80
// console.log(-20 << 4); // -320

// NOTE -> a<<b;   = a * 2^b; isme bas ye rule follow hoga fir chahe a ki value +ve ho ya -ve ;


//  Bitwise Not   ~ will convert into -

console.log(~7); // ~(7+1) => ~(8) => Output = -8
console.log(~(-9)); // ~(-9 + 1) => -(-8) => Output = 8